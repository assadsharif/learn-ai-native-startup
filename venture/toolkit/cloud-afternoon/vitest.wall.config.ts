import { defineConfig } from "vite-plus";

// The wall tests talk to the real toolkit database, so they run in Node, not in the Worker.
export default defineConfig({
	test: { include: ["test/wall.test.ts"], environment: "node", testTimeout: 30_000 },
});
