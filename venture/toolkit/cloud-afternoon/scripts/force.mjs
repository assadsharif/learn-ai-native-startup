// Turns FORCE ROW LEVEL SECURITY on or off, to show that the wall tests can fail.
// Usage: node scripts/force.mjs off, run the wall tests, then node scripts/force.mjs on.
import { loadEnvFile } from "node:process";
import { neon } from "@neondatabase/serverless";

loadEnvFile(".dev.vars");
const word = { on: "FORCE", off: "NO FORCE" }[process.argv[2]];
if (!word) {
	throw new Error("Say on or off.");
}
const sql = neon(process.env.OWNER_DATABASE_URL);
await sql.query(`ALTER TABLE notes ${word} ROW LEVEL SECURITY`);
const [table] =
	await sql`SELECT relrowsecurity, relforcerowsecurity FROM pg_class WHERE relname = 'notes'`;
console.log(table);
