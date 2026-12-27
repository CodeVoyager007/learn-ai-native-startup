export type MarkedText = { kind: string; text: string; spans: Array<{ label: "person" | "phone" | "cnic" | "account" | "email"; start: number; end: number }> };
export const TEXTS: readonly MarkedText[];
