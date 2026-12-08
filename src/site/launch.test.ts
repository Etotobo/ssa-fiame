import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { NAV_ORDER, pagePath } from "./pages";
import { pageHead } from "./head";
import { PLAUSIBLE, plausibleLoader } from "./analytics";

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

  it("Plausible: stats.agenda.cm, site ssa-fiame.cm, added only on ssa-fiame.cm", () => {
    expect(PLAUSIBLE).toEqual({
      host: "ssa-fiame.cm",
      domain: "ssa-fiame.cm",
      src: "https://stats.agenda.cm/js/script.js",
    });
    const js = plausibleLoader();
    const run = (hostname: string) => {
      const added: Record<string, unknown>[] = [];
      const el = { setAttribute(k: string, v: string) { (this as Record<string, unknown>)[k] = v; } };
      new Function("location", "document", js)(
        { hostname },
        { createElement: () => ({ ...el }), head: { appendChild: (s: Record<string, unknown>) => added.push(s) } },
      );
      return added;
    };
    expect(run("ssa-fiame.cm")).toHaveLength(1);
    expect(run("ssa-fiame.cm")[0]).toMatchObject({ src: PLAUSIBLE.src, "data-domain": "ssa-fiame.cm", defer: true });
    for (const other of ["ssa-fiame.acceptit.cm", "www.ssa-fiame.cm", "ssa-fiame.lovable.app", "localhost"]) {
      expect(run(other)).toHaveLength(0);
    }
    expect(ROOT).toContain("plausibleLoader()");
  });
});
