/** A small stand-in for Claude or ChatGPT: a sandboxed frame and the standard bridge. The test answers its tool calls. */
import { AppBridge, PostMessageTransport } from "@modelcontextprotocol/ext-apps/app-bridge";

type Answer = { isError?: boolean; content: { type: "text"; text: string }[]; structuredContent?: Record<string, unknown> };
declare global {
  interface Window {
    onTool(call: { name: string; arguments?: unknown }): Promise<Answer>;
    onLink(url: string): Promise<boolean>;
    open_screen(html: string, first: Answer, theme: "light" | "dark"): Promise<void>;
    set_theme(theme: "light" | "dark"): void;
  }
}

let bridge: AppBridge;
window.open_screen = async (html, first, theme) => {
  const frame = document.querySelector("iframe")!;
  bridge = new AppBridge(null, { name: "made-up-host", version: "1.0.0" }, { serverTools: {}, openLinks: {} }, { hostContext: { theme } });
  bridge.oncalltool = async (call) => (await window.onTool(call)) as never;
  bridge.onopenlink = async ({ url }) => ((await window.onLink(url)) ? {} : { isError: true });
  bridge.onsizechange = ({ height }) => { if (height) frame.style.height = `${height}px`; };
  const ready = new Promise<void>((done) => { bridge.oninitialized = () => done(); });
  await bridge.connect(new PostMessageTransport(frame.contentWindow!, frame.contentWindow!));
  frame.srcdoc = html;
  await ready;
  await bridge.sendToolResult(first as never);
};
window.set_theme = (theme) => bridge.setHostContext({ theme });
