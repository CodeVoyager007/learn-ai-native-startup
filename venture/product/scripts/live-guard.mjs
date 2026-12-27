// The database tests empty the database they are given. This stops them from ever getting the live one.

/** The database a connection string names, without its password. Neon's pooled and direct addresses are one database. */
const databaseOf = (url) => {
  const { hostname, pathname } = new URL(url);
  return hostname.replace("-pooler.", ".").toLowerCase() + pathname;
};

/** Throws when `testUrl` is the DATABASE_URL in the text of a .dev.vars file, which is the live one. */
export function refuseLiveDatabase(testUrl, devVars) {
  const live = /^\s*(?:export\s+)?DATABASE_URL\s*=\s*["']?([^"'\s]+)/m.exec(devVars)?.[1];
  if (live !== undefined && databaseOf(testUrl) === databaseOf(live)) {
    throw new Error("DATABASE_URL is the live database in .dev.vars, and these tests empty the database they run on. Use the Neon test branch.");
  }
}
