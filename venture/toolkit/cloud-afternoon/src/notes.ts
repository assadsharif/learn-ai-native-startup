import { neon } from "@neondatabase/serverless";

export interface Note {
	id: string;
	company_id: string;
	body: string;
}

export interface NotesQuery {
	/** Ask for another company's rows. The wall must still refuse. */
	askFor?: string | undefined;
	/** Ask for one row by its ID. */
	id?: string | undefined;
}

/**
 * Reads notes as one company. The company is set and the rows are read in the same
 * transaction: `true` makes the setting end with it, so the next request on a shared
 * connection can't inherit it.
 */
export async function readNotes(
	databaseUrl: string,
	company: string,
	{ askFor, id }: NotesQuery = {},
): Promise<Array<Note>> {
	const sql = neon(databaseUrl);
	const [, rows] = await sql.transaction(
		[
			sql`SELECT set_config('app.company_id', ${company}, true)`,
			sql`SELECT id, company_id, body FROM notes
				WHERE (${askFor ?? null}::text IS NULL OR company_id = ${askFor ?? null})
				AND (${id ?? null}::uuid IS NULL OR id = ${id ?? null}::uuid)
				ORDER BY body`,
		],
		{ readOnly: true },
	);
	return (rows ?? []).map((row) => ({
		id: String(row.id),
		company_id: String(row.company_id),
		body: String(row.body),
	}));
}
