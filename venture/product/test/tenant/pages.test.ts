/** The pages are one script kept inside a string, so the compiler cannot see a mistake in it. */
import { expect, it } from "vitest";
import { SIGNED_PAGE_SCRIPT } from "../../src/screens/screens.generated.ts";
import { appPage } from "../../src/customer/pages.ts";

it("sends a page whose script a browser can read", async () => {
  const script = /<script[^>]*>([\s\S]*)<\/script>/.exec(await appPage().text())![1];
  expect(script).toContain("start();");
  // Reads it without running it. A mistake in the script throws here.
  expect(() => new Function(script)).not.toThrow();
});

it("adds the bill screen to the approval page only, as a second script a browser can read", async () => {
  const page = await appPage(true).text();
  expect(page.match(/<script /g)).toHaveLength(2);
  expect(page).toContain("showBill");
  expect(await appPage().text()).not.toContain(SIGNED_PAGE_SCRIPT);
  expect(() => new Function(SIGNED_PAGE_SCRIPT)).not.toThrow();
});
