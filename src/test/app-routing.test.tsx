import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches the single Privacy and Cookie page at /privacy", () => {
    const router = createRouter({ routeTree });

    const matches = router.matchRoutes("/privacy");

    expect(matches.at(-1)?.routeId).toBe("/privacy");
  });

  it("matches the dedicated 404 page generated as 404.html", () => {
    const router = createRouter({ routeTree });

    const matches = router.matchRoutes("/404");

    expect(matches.at(-1)?.routeId).toBe("/404");
  });
});
