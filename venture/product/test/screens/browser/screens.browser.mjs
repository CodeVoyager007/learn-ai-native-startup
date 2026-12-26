/** Step 22: the bill screen in a real browser, as an AI app shows it and on the signed page. Made-up data only. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { after, before, describe, it } from "node:test";
import { chromium } from "playwright-core";
import { appPage } from "../../../src/customer/pages.ts";
import { countsOf, reviewLines } from "../../../src/review/lines.ts";
import { BILL_REVIEW_HTML } from "../../../src/screens/screens.generated.ts";

const HOST = readFileSync(new URL("../../../dist/screen-tests/host.js", import.meta.url), "utf8");
const HOST_PAGE = "https://ai-app.example/";
const FRAME = '<!doctype html><style>body{margin:0}iframe{border:0;width:100%;height:600px}</style><iframe sandbox="allow-scripts"></iframe>';
const PLANTED = '<img src=x onerror="window.top.hacked=1;window.hacked=1"><script>window.hacked=1</script>';
const LINK = "https://door.example/approvals?token=made-up";
const line = (lineNo, over = {}) => ({
  lineNo, medicine: `Medicine ${lineNo}`, batch: `B-${lineNo}`, expiry: "2027-02-10", quantity: lineNo, unitPricePkr: "10.00", uncertain: false, uncertainFields: [], ...over,
});
const LINES = [line(1), line(2, { uncertain: true, uncertainFields: ["expiry"] }), line(3, { medicine: PLANTED }), line(4, { quantity: null })];

let browser;
before(async () => {
  browser = await chromium.launch(process.platform === "win32" ? { channel: "msedge" } : { channel: "chromium" });
});
after(() => browser?.close());

/** Stands in for our server: the same line rules, with the marks kept here. */
async function chat({ canMark = true, theme = "light", width = 900, lines = LINES, pageSize = 100, refuse = null, linkOpens = true, jobStatus = null } = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 } });
  const page = await context.newPage();
  const seen = { calls: [], links: [], requests: [], errors: [], gate: null };
  page.on("request", (r) => /^https?:/.test(r.url()) && r.url() !== HOST_PAGE && seen.requests.push(r.url()));
  page.on("pageerror", (e) => seen.errors.push(e.message));
  const marks = {};
  const review = (offset = 0) => {
    const all = reviewLines(lines, marks), part = all.slice(offset, offset + pageSize), next = offset + part.length;
    return { isError: false, content: [{ type: "text", text: "as text" }], structuredContent: {
      itemId: "bill-1", distributor: PLANTED, invoiceNumber: "INV-1", billDate: "2026-12-25", totalPkr: null, canMark,
      totalLines: all.length, nextOffset: next < all.length ? next : null, counts: countsOf(all), jobStatus, lines: part,
    } };
  };
  await page.exposeFunction("onTool", async ({ name, arguments: args }) => {
    seen.calls.push([name, args]);
    if (seen.gate) await seen.gate;
    if (refuse) return { isError: true, content: [{ type: "text", text: refuse }] };
    if (name === "review_waiting_bill") return review(args.offset);
    if (name === "get_approval_link") return { content: [{ type: "text", text: "link" }], structuredContent: { itemId: "bill-1", approvalLink: LINK, validForHours: 24 } };
    if (args.mark === "clear") delete marks[args.lineNo];
    else marks[args.lineNo] = { accept: "accepted", flag: "flagged" }[args.mark];
    return { content: [{ type: "text", text: "saved" }], structuredContent: { itemId: "bill-1", lineNo: args.lineNo, mark: marks[args.lineNo] ?? null, marks, counts: countsOf(reviewLines(lines, marks)) } };
  });
  await page.exposeFunction("onLink", (url) => { seen.links.push(url); return linkOpens; });
  // A real address: Edge crashes on a sandboxed frame inside a blank page.
  await page.route("**/*", (route) => (route.request().url() === HOST_PAGE ? route.fulfill({ contentType: "text/html", body: FRAME }) : route.abort()));
  await page.goto(HOST_PAGE);
  await page.addScriptTag({ content: HOST });
  await page.evaluate(([html, first, t]) => window.open_screen(html, first, t), [BILL_REVIEW_HTML, review(), theme]);
  const screen = page.frameLocator("iframe");
  await screen.getByRole("listitem").first().waitFor();
  const frame = page.frames().find((f) => f !== page.mainFrame());
  return { page, screen, frame, seen, close: () => context.close() };
}

/** Contrast by the WCAG formula, on the colours the browser really used. */
const contrast = (locator) => locator.evaluate((el) => {
  const paint = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const rgb = (colour) => { paint.clearRect(0, 0, 1, 1); paint.fillStyle = colour; paint.fillRect(0, 0, 1, 1); return [...paint.getImageData(0, 0, 1, 1).data]; };
  let back = el;
  while (back && rgb(getComputedStyle(back).backgroundColor)[3] === 0) back = back.parentElement;
  const light = (c) => c.slice(0, 3).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  const [a, b] = [light(rgb(getComputedStyle(el).color)), light(back ? rgb(getComputedStyle(back).backgroundColor) : [255, 255, 255])].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
});

describe("the bill screen in an AI app", () => {
  it("shows doubtful lines first and marked, with no approve button", async () => {
    const s = await chat();
    const titles = await s.screen.getByRole("heading", { level: 3 }).allTextContents();
    assert.deepEqual(titles.map((t) => /Line \d+/.exec(t)[0]), ["Line 2", "Line 4", "Line 1", "Line 3"]);
    assert.match(titles[0], /Doubtful: check the expiry/);
    assert.equal(await s.screen.getByRole("button", { name: /^(approve|reject)/i }).count(), 0);
    assert.equal(await s.screen.getByText("Nothing is approved here.").count(), 1);
    await s.close();
  });

  it("shows how the monthly expiry run is going, and nothing when there is no run (step 23)", async () => {
    const running = await chat({ jobStatus: "2 return drafts are waiting for you." });
    assert.equal(await running.screen.getByText("Monthly expiry run: 2 return drafts are waiting for you.").count(), 1);
    assert.ok((await contrast(running.screen.locator(".job"))) >= 4.5);
    await running.close();
    const none = await chat();
    assert.equal(await none.screen.locator(".job").count(), 0);
    await none.close();
  });

  it("shows HTML and script from a bill as plain text, and asks the network for nothing", async () => {
    const s = await chat();
    assert.equal(await s.screen.getByText(PLANTED, { exact: true }).count(), 2);
    assert.equal(await s.screen.locator("img, .lines script").count(), 0);
    assert.equal(await s.frame.evaluate(() => window.hacked), undefined);
    assert.equal(await s.page.evaluate(() => window.hacked), undefined);
    assert.deepEqual(s.seen.requests, []);
    assert.deepEqual(s.seen.errors, []);
    await s.close();
  });

  it("turns a click into one tool call, and changes only after the server answers", async () => {
    const s = await chat();
    let open;
    s.seen.gate = new Promise((done) => { open = done; });
    const flag = s.screen.getByRole("button", { name: "Flag line 2, Medicine 2" });
    await flag.click();
    await flag.click({ force: true }); // an impatient second click
    assert.equal(await flag.getAttribute("aria-pressed"), "false");
    open();
    await s.screen.getByText("You flagged this line").waitFor();
    assert.deepEqual(s.seen.calls, [["save_bill_line_mark", { itemId: "bill-1", lineNo: 2, mark: "flag" }]]);
    assert.equal(await flag.getAttribute("aria-pressed"), "true");
    assert.match(await s.screen.locator(".counts").textContent(), /3 not checked yet, 1 flagged/);
    await flag.click();
    await s.screen.getByText("4 not checked yet, 0 flagged").waitFor();
    assert.equal(s.seen.calls[1][1].mark, "clear");
    await s.close();
  });

  it("shows the server's refusal and marks nothing", async () => {
    const s = await chat({ refuse: "Your role in this shop does not allow that." });
    await s.screen.getByRole("button", { name: "Accept line 1, Medicine 1" }).click();
    await s.screen.getByRole("status").getByText("Your role in this shop does not allow that.").waitFor();
    assert.equal(await s.screen.locator("[aria-pressed=true]").count(), 0);
    await s.close();
  });

  it("gives the person who sent the bill no buttons", async () => {
    const s = await chat({ canMark: false });
    assert.equal(await s.screen.getByRole("listitem").count(), 4);
    assert.equal(await s.screen.getByRole("button").count(), 0);
    assert.equal(await s.screen.getByText(/You sent this bill/).count(), 1);
    await s.close();
  });

  it("opens the signed page through the AI app, or shows the address if the app will not", async () => {
    for (const linkOpens of [true, false]) {
      const s = await chat({ linkOpens });
      await s.screen.getByRole("button", { name: /Open the signed page/ }).click();
      await s.screen.getByRole("status").getByText(linkOpens ? "Nothing is approved yet" : LINK).waitFor();
      assert.deepEqual(s.seen.calls, [["get_approval_link", { itemId: "bill-1" }]]);
      assert.deepEqual(s.seen.links, [LINK]);
      await s.close();
    }
  });

  it("asks for the rest of a long bill only when the person wants it", async () => {
    const s = await chat({ lines: Array.from({ length: 7 }, (_, i) => line(i + 1)), pageSize: 3 });
    assert.equal(await s.screen.getByRole("listitem").count(), 3);
    await s.screen.getByRole("button", { name: "Show more lines (4 left)" }).click();
    await s.screen.getByRole("button", { name: "Show more lines (1 left)" }).click();
    await s.screen.getByRole("listitem").nth(6).waitFor();
    assert.equal(await s.screen.getByRole("button", { name: /Show more/ }).count(), 0);
    assert.deepEqual(s.seen.calls.map(([, a]) => a.offset), [3, 6]);
    await s.close();
  });

  it("works with the keyboard alone, with a focus ring you can see", async () => {
    const s = await chat();
    await s.screen.getByRole("button", { name: "Accept line 2, Medicine 2" }).focus();
    await s.page.keyboard.press("Tab");
    const now = () => s.frame.evaluate(() => {
      const { outlineStyle, outlineWidth } = getComputedStyle(document.activeElement);
      return { name: document.activeElement.getAttribute("aria-label"), outlineStyle, wide: parseFloat(outlineWidth) >= 2 };
    });
    assert.deepEqual(await now(), { name: "Flag line 2, Medicine 2", outlineStyle: "solid", wide: true });
    await s.page.keyboard.press("Enter");
    await s.screen.getByText("You flagged this line").waitFor();
    assert.equal((await now()).name, "Flag line 2, Medicine 2");
    await s.page.keyboard.press("Tab");
    await s.page.keyboard.press("Space");
    await s.screen.getByText("You accepted this line").waitFor();
    assert.deepEqual(s.seen.calls.map(([, a]) => [a.lineNo, a.mark]), [[2, "flag"], [4, "accept"]]);
    for (let i = 0; i < 6; i += 1) await s.page.keyboard.press("Tab");
    assert.match(await s.frame.evaluate(() => document.activeElement.textContent), /Open the signed page/);
    await s.close();
  });

  it("fits a phone, with buttons big enough for a thumb", async () => {
    const long = "x".repeat(110);
    const s = await chat({ width: 320, lines: [line(1, { medicine: long, batch: long }), ...LINES.slice(1)] });
    assert.ok(await s.frame.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), "scrolls sideways");
    for (const button of await s.screen.getByRole("button").all()) {
      const box = await button.boundingBox();
      assert.ok(box.height >= 44 && box.width >= 44, `${box.width}x${box.height}`);
    }
    await s.close();
  });

  it("follows the AI app's theme, readable in light and dark", async () => {
    const s = await chat({ theme: "light" });
    const back = () => s.screen.locator(".bill-review").evaluate((el) => getComputedStyle(el).backgroundColor);
    const readable = async (theme) => {
      for (const css of ["h2", ".tag", "dt", "dd", "button", ".main", ".status"]) {
        const ratio = await contrast(s.screen.locator(css).first());
        assert.ok(ratio >= 4.5, `${css} in ${theme}: ${ratio.toFixed(2)}`);
      }
    };
    const light = await back();
    await readable("light");
    await s.page.evaluate(() => window.set_theme("dark"));
    await s.page.waitForTimeout(300);
    assert.notEqual(await back(), light);
    await readable("dark");
    await s.close();
  });
});

describe("the same screen on the signed page", () => {
  async function signed({ marks = { 2: "flagged" }, fail = false, width = 900 } = {}) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await context.newPage();
    const seen = { decided: [], errors: [] };
    page.on("pageerror", (e) => seen.errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && /Content Security/i.test(m.text()) && seen.errors.push(m.text()));
    const html = appPage(true);
    const headers = Object.fromEntries(html.headers), body = await html.text();
    await page.route("**/*", async (route) => {
      const path = new URL(route.request().url()).pathname;
      const json = (value, status = 200) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(value) });
      if (path === "/approvals") return route.fulfill({ status: 200, headers, body });
      if (path === "/api/v1/me") return json({ name: "Made-up owner", role: "owner", company: "Made-up shop" });
      if (path === "/api/v1/approvals/open") return json({ status: "open", marks, view: { returnLine: null, bill: { distributor: PLANTED, invoiceNumber: "INV-1", billDate: "2026-12-25", lines: LINES } } });
      if (path === "/api/v1/approvals/decide") {
        seen.decided.push(route.request().postDataJSON());
        return fail ? json({ error: "Line 4 needs a quantity." }, 422) : json({ status: "approved", message: "Recorded." });
      }
      return route.abort();
    });
    await page.goto(LINK);
    await page.getByRole("listitem").first().waitFor();
    return { page, seen, close: () => context.close() };
  }

  it("shows the person's flags, lets them correct, and approves every line in the paper's order", async () => {
    const s = await signed();
    assert.equal(await s.page.getByText("You flagged this line in the chat").count(), 1);
    assert.equal(await s.page.getByText(PLANTED).count(), 1);
    assert.equal(await s.page.evaluate(() => window.hacked), undefined);
    const doubtful = s.page.getByRole("listitem").first();
    await doubtful.getByLabel("Expiry (please check)").fill("2027-03-31");
    await s.page.getByRole("listitem").nth(1).getByLabel("Quantity (please check)").fill("9");
    await s.page.getByRole("button", { name: "Approve" }).click();
    await s.page.getByText("Recorded.").waitFor();
    const [sent] = s.seen.decided;
    assert.equal(sent.token, "made-up");
    assert.equal(sent.decision, "approve");
    assert.deepEqual(sent.lines.map((l) => l.lineNo), [1, 2, 3, 4]);
    assert.deepEqual(sent.lines[1], { lineNo: 2, medicine: "Medicine 2", batch: "B-2", expiry: "2027-03-31", quantity: 2, unitPricePkr: "10.00" });
    assert.equal(sent.lines[2].medicine, PLANTED);
    assert.equal(sent.lines[3].quantity, 9);
    assert.deepEqual(s.seen.errors, []);
    await s.close();
  });

  it("keeps the corrections when the server refuses, and can reject", async () => {
    const s = await signed({ fail: true, width: 320 });
    await s.page.getByRole("listitem").first().getByLabel("Batch").fill("FIXED");
    await s.page.getByRole("button", { name: "Approve" }).click();
    await s.page.getByText("Line 4 needs a quantity.").waitFor();
    assert.equal(await s.page.getByRole("listitem").first().getByLabel("Batch").inputValue(), "FIXED");
    assert.ok(await s.page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), "scrolls sideways");
    await s.page.getByRole("button", { name: "Reject" }).click();
    await s.page.waitForTimeout(200);
    assert.deepEqual(s.seen.decided[1], { token: "made-up", decision: "reject" });
    await s.close();
  });
});
