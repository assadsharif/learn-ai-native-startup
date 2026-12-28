import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

const get = (path: string, headers: Record<string, string> = {}) =>
	exports.default.fetch(new Request(`https://toolkit.test${path}`, { headers }));

it("answers /hello", async () => {
	const response = await get("/hello");
	expect(response.status).toBe(200);
	expect(await response.text()).toContain("Hello");
});

it("keeps two companies' counters apart", async () => {
	expect(await (await get("/count/shop-a")).json()).toEqual({ company: "shop-a", count: 1 });
	expect(await (await get("/count/shop-a")).json()).toEqual({ company: "shop-a", count: 2 });
	expect(await (await get("/count/shop-b")).json()).toEqual({ company: "shop-b", count: 1 });
	expect(await (await get("/count/shop-a")).json()).toEqual({ company: "shop-a", count: 3 });
});

it("refuses a bad company name or id before it reaches the database", async () => {
	expect((await get("/count/Shop%20A")).status).toBe(400);
	expect((await get("/rows", { "x-test-company": "a' OR '1'='1" })).status).toBe(400);
	expect((await get("/rows?id=1", { "x-test-company": "shop-a" })).status).toBe(400);
});

it("answers 404 for any other path", async () => {
	expect((await get("/")).status).toBe(404);
});
