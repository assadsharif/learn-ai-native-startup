// Creates two roles without BYPASSRLS, the notes table and two made-up shops' rows.
// Needs ADMIN_DATABASE_URL in the environment. Writes the two roles' connection
// strings to the git-ignored .dev.vars, and prints no secret.
import { randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

const admin = process.env.ADMIN_DATABASE_URL;
if (!admin) {
	throw new Error("Set ADMIN_DATABASE_URL first.");
}

const passwords = {
	toolkit_owner: randomBytes(24).toString("hex"),
	toolkit_worker: randomBytes(24).toString("hex"),
};
const urlFor = (role) => {
	const url = new URL(admin);
	url.username = role;
	url.password = passwords[role];
	return url.toString();
};

const asAdmin = neon(admin);
for (const [role, password] of Object.entries(passwords)) {
	// The password is hex, so it can't break out of the quotes.
	await asAdmin.query(
		`CREATE ROLE ${role} LOGIN NOBYPASSRLS NOCREATEDB NOCREATEROLE PASSWORD '${password}'`,
	);
}
await asAdmin.query("GRANT USAGE, CREATE ON SCHEMA public TO toolkit_owner");
await asAdmin.query("GRANT USAGE ON SCHEMA public TO toolkit_worker");

writeFileSync(
	".dev.vars",
	`DATABASE_URL="${urlFor("toolkit_worker")}"\nOWNER_DATABASE_URL="${urlFor("toolkit_owner")}"\n`,
);

const asOwner = neon(urlFor("toolkit_owner"));
const statements = readFileSync("migrations/001_notes.sql", "utf8")
	.replaceAll(/--.*$/gm, "")
	.split(";")
	.map((statement) => statement.trim())
	.filter(Boolean);
await asOwner.transaction(statements.map((statement) => asOwner.query(statement)));

const notes = {
	"shop-a": ["Paid the electricity bill", "Bought 20 kg of sugar"],
	"shop-b": ["Paid the rent", "Sold 3 cartons of juice"],
};
for (const [company, bodies] of Object.entries(notes)) {
	await asOwner.transaction([
		asOwner`SELECT set_config('app.company_id', ${company}, true)`,
		...bodies.map(
			(body) => asOwner`INSERT INTO notes (company_id, body) VALUES (${company}, ${body})`,
		),
	]);
}
await asAdmin.query("REVOKE CREATE ON SCHEMA public FROM toolkit_owner");
console.log("Roles, table and rows are ready. Connection strings are in .dev.vars.");
