import { DurableObject, env, exports } from "cloudflare:workers";
import { readNotes } from "./notes.ts";

const COMPANY = /^[a-z0-9-]{1,40}$/;
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/** One object for each company. Its name decides whose count it holds. */
export class CompanyCounter extends DurableObject {
	async increment(): Promise<number> {
		const count = ((await this.ctx.storage.get<number>("count")) ?? 0) + 1;
		await this.ctx.storage.put("count", count);
		return count;
	}
}

export default {
	async fetch(request): Promise<Response> {
		const url = new URL(request.url);
		if (request.method !== "GET") {
			return new Response("Use GET", { status: 405 });
		}

		if (url.pathname === "/hello") {
			return new Response("Hello from Ledger Desk's toolkit!");
		}

		const company = url.pathname.match(/^\/count\/([^/]+)$/)?.[1];
		if (company !== undefined) {
			if (!COMPANY.test(company)) {
				return new Response("Bad company name", { status: 400 });
			}
			const counter = exports.CompanyCounter.getByName(`company:${company}`);
			return Response.json({ company, count: await counter.increment() });
		}

		if (url.pathname === "/rows") {
			// Only in this toolkit does a header name the company. Anyone can type a header,
			// so from step 20 on the company comes from the signed-in user.
			const viewer = request.headers.get("x-test-company") ?? "";
			const id = url.searchParams.get("id") ?? undefined;
			if (viewer !== "" && !COMPANY.test(viewer)) {
				return new Response("Bad company name", { status: 400 });
			}
			if (id !== undefined && !UUID.test(id)) {
				return new Response("Bad id", { status: 400 });
			}
			const askFor = url.searchParams.get("company") ?? undefined;
			try {
				const rows = await readNotes(env.DATABASE_URL, viewer, { askFor, id });
				return Response.json({ viewer: viewer || null, askedFor: askFor ?? null, rows });
			} catch (error) {
				// The message can hold the host name, so the caller gets none of it.
				console.error("Reading notes failed", error instanceof Error ? error.name : "unknown");
				return new Response("The notes can't be read right now", { status: 502 });
			}
		}

		return new Response("Not found", { status: 404 });
	},
} satisfies ExportedHandler;
