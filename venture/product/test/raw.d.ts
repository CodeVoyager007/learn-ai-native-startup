/** Lets a test read a project file as plain text. */
declare module "*?raw" {
  const text: string;
  export default text;
}

/** Lets a test read many project files as plain text. */
interface ImportMeta {
  glob<T>(pattern: string, options: { query: "?raw"; import: "default"; eager: true }): Record<string, T>;
}
