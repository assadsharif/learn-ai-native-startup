/// <reference types="node" />
import { loadEnvFile } from "node:process";
import { neon } from "@neondatabase/serverless";
import { beforeAll, describe, expect, it } from "vite-plus/test";
import { readNotes } from "../src/notes.ts";

loadEnvFile(".dev.vars");
const urls = {
	"the Worker's role": process.env.DATABASE_URL ?? "",
	"the table's owner": process.env.OWNER_DATABASE_URL ?? "",
};

describe.each(Object.entries(urls))("as %s", (_name, url) => {
	let idOfB: string;
	beforeAll(async () => {
		const [note] = await readNotes(url, "shop-b", { askFor: "shop-b" });
		if (!note) {
			throw new Error("Shop B has no rows, so these tests would prove nothing.");
		}
		idOfB = note.id;
	});

	it("shows shop A only shop A's rows", async () => {
		const rows = await readNotes(url, "shop-a");
		expect(rows.map((row) => row.company_id)).toEqual(["shop-a", "shop-a"]);
	});

	it("shows shop A nothing when it asks for shop B", async () => {
		expect(await readNotes(url, "shop-a", { askFor: "shop-b" })).toEqual([]);
	});

	it("shows shop A nothing when it knows the ID of shop B's record", async () => {
		expect(await readNotes(url, "shop-a", { id: idOfB })).toEqual([]);
		expect(await readNotes(url, "shop-b", { id: idOfB })).toHaveLength(1);
	});

	it("shows nothing, not everything, when no company is set", async () => {
		const sql = neon(url);
		expect(await sql`SELECT * FROM notes`).toEqual([]);
		expect(await readNotes(url, "")).toEqual([]);
	});

	it("refuses a row that shop A writes for shop B", async () => {
		const sql = neon(url);
		const write = sql.transaction([
			sql`SELECT set_config('app.company_id', 'shop-a', true)`,
			sql`INSERT INTO notes (company_id, body) VALUES ('shop-b', 'should never be saved')`,
			// Always fails, so the row isn't saved even when the wall is down.
			sql`SELECT 1 / 0`,
		]);
		await expect(write).rejects.toThrow(/row-level security/);
	});

	it("can't bypass the wall", async () => {
		const sql = neon(url);
		const [role] =
			await sql`SELECT rolbypassrls, rolsuper FROM pg_roles WHERE rolname = current_user`;
		expect(role).toEqual({ rolbypassrls: false, rolsuper: false });
	});
});
