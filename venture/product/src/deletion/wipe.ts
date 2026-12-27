/** Emptying one Durable Object, and checking that it is empty. */
type Storage = DurableObjectState["storage"];

/** An object writes its own name and empty tables again when it wakes. Neither is customer data. */
const OWN_KEYS = new Set(["live:name"]);
const OWN_TABLES = new Set(["durable_schema", "durable_metadata"]);

export interface Wipeable {
  /** Deletes everything in it and says how many things there were. */
  wipe(): Promise<number>;
  /** How many things are in it now. */
  holds(): Promise<number>;
}

export async function thingsIn(storage: Storage): Promise<number> {
  let things = [...(await storage.list()).keys()].filter((key) => !OWN_KEYS.has(key)).length;
  const tables = [...storage.sql.exec<{ name: string }>("select name from sqlite_master where type = 'table'")].map((row) => row.name);
  for (const table of tables.filter((name) => !name.startsWith("_cf_") && !name.startsWith("sqlite_") && !OWN_TABLES.has(name))) {
    things += storage.sql.exec<{ n: number }>(`select count(*) as n from "${table}"`).one().n;
  }
  return things;
}

export async function wipeAll(storage: Storage): Promise<number> {
  const things = await thingsIn(storage);
  await storage.deleteAlarm();
  await storage.deleteAll();
  return things;
}
