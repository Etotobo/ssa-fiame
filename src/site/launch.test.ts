import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { NAV_ORDER, pagePath } from "./pages";
import { pageHead } from "./head";
import { PLAUSIBLE_HOST, PLAUSIBLE_INIT, PLAUSIBLE_SRC, plausibleLoader } from "./analytics";

// Going live on ssa-fiame.cm (founder 08/12).
const ROOT = readFileSync("src/routes/__root.tsx", "utf8");

describe("live on ssa-fiame.cm", () => {
  it("every page: canonical, og:url and og:image on https://ssa-fiame.cm", () => {
    for (const key of NAV_ORDER) {
      for (const lang of ["fr", "en"] as const) {
        const h = pageHead(key, lang);
        const url = `https://ssa-fiame.cm${pagePath(key, lang)}`;
        expect(h.links.find((l) => l.rel === "canonical")?.href).toBe(url);
        expect(h.meta.find((m) => "property" in m && m.property === "og:url")).toEqual({
          property: "og:url",
          content: url,
        });
        const img = h.meta.find((m) => "property" in m && m.property === "og:image");
        expect(img && "content" in img && img.content.startsWith("https://ssa-fiame.cm/")).toBe(true);
      }
    }
  });

  it("pages are indexable; only the 404 and the server error page say noindex", () => {
    const head = ROOT.slice(ROOT.indexOf("head: () =>"), ROOT.indexOf("shellComponent"));
    expect(head).not.toContain('name: "robots"');
    const notFound = ROOT.slice(ROOT.indexOf("function NotFoundComponent"), ROOT.indexOf("function ErrorComponent"));
    expect(notFound).toContain('content="noindex, nofollow"');
    expect(readFileSync("src/lib/error-page.ts", "utf8")).toContain("noindex");
  });

  it("sitemap.xml lists the 14 pages (7 FR + 7 EN) with their language alternates", () => {
    const xml = readFileSync("public/sitemap.xml", "utf8");
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const expected = NAV_ORDER.flatMap((k) =>
      (["fr", "en"] as const).map((l) => `https://ssa-fiame.cm${pagePath(k, l)}`),
    );
    expect(locs.sort()).toEqual(expected.sort());
    expect(xml.match(/hreflang="x-default"/g)?.length).toBe(14);
  });

  it("robots.txt allows everything and names the sitemap", () => {
    const robots = readFileSync("public/robots.txt", "utf8");
    expect(robots).toContain("User-agent: *\nAllow: /");
    expect(robots).not.toMatch(/Disallow:\s*\//);
    expect(robots).toContain("Sitemap: https://ssa-fiame.cm/sitemap.xml");
  });

  it("Plausible: the founder's code (08/12), exactly, in the head", () => {
    // The code given by the founder, as Plausible CE shows it for ssa-fiame.cm.
    const given = `<script async src="https://stats.agenda.cm/js/pa-mCqT3ECNE4S1GxWQSifyP.js"></script>
<script>
  window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};
  plausible.init()
</script>`;
    expect(given).toContain(`src="${PLAUSIBLE_SRC}"`);
    expect(given).toContain(`<script>\n  ${PLAUSIBLE_INIT}\n</script>`);
    expect(ROOT).toContain("scripts: [{ children: plausibleLoader() }]");
    expect(ROOT).not.toContain("script.js");
  });

  it("Plausible: loaded only on ssa-fiame.cm (founder 08/12, figures for SSA's partners)", () => {
    expect(PLAUSIBLE_HOST).toBe("ssa-fiame.cm");
    const run = (hostname: string) => {
      const added: Record<string, unknown>[] = [];
      const win: Record<string, any> = {};
      new Function("location", "document", "window", "plausible", plausibleLoader().replace(/plausible\.init\(\)$/m, "window.plausible.init()").replace(/\(plausible\.q=plausible\.q/g, "(window.plausible.q=window.plausible.q").replace(/plausible\.init=plausible\.init/g, "window.plausible.init=window.plausible.init").replace(/plausible\.o=/g, "window.plausible.o="))(
        { hostname },
        { createElement: () => ({}), head: { appendChild: (s: Record<string, unknown>) => added.push(s) } },
        win,
        undefined,
      );
      return { added, win };
    };
    const live = run("ssa-fiame.cm");
    expect(live.added).toEqual([{ async: true, src: PLAUSIBLE_SRC }]);
    expect(typeof live.win["plausible"]).toBe("function");
    for (const other of ["www.ssa-fiame.cm", "ssa-fiame.acceptit.cm", "ssa-fiame.lovable.app", "id-preview--x.lovable.app", "localhost"]) {
      const r = run(other);
      expect(r.added).toHaveLength(0);
      expect(r.win["plausible"]).toBeUndefined();
    }
  });
});
