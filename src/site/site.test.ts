import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { langOf, pageAt, pagePath, NAV_ORDER } from "./pages";
import {
  BOOK,
  bookMessage,
  COMMON,
  EXHIBIT,
  FIAME,
  MAGAZINE,
  PACK_ROWS,
  fcfa,
  PARTNER_LIST,
  partnerMessage,
  PROGRAMME,
  REMINDER,
  slotTime,
  SPONSOR,
  MINEFOP,
  standMessage,
  standOption,
  STANDS,
  SECTORS,
} from "./content";
import { registerLink, waLink, SSA } from "./ssa";
import { frTypo } from "./typo";

describe("SSA site settings", () => {
  it("page addresses: French at the root, English under /en, both ways", () => {
    expect(pagePath("home", "fr")).toBe("/");
    expect(pagePath("home", "en")).toBe("/en");
    expect(pagePath("stands", "fr")).toBe("/exposants");
    expect(pagePath("stands", "en")).toBe("/en/exhibitors");
    for (const k of NAV_ORDER) {
      if (k === "home") continue;
      for (const l of ["fr", "en"] as const) {
        const slug: string = pagePath(k, l).split("/").pop()!;
        expect(pageAt(slug, l)).toBe(k);
      }
    }
    expect(pageAt("nope", "fr")).toBeNull();
    expect(langOf("/en/about")).toBe("en");
    expect(langOf("/english")).toBe("fr");
  });

  it("stands: five types numbered 1 to 5 (founder 29/11); message as in the texts", () => {
    expect(STANDS.map((x) => x.type)).toEqual([1, 2, 3, 4, 5]);
    expect(STANDS.map((x) => [x.size, x.price])).toEqual([
      [9, 75000],
      [9, 50000],
      [6, 50000],
      [4, 35000],
      [2, 20000],
    ]);
    for (const s of STANDS) expect(s.price > 0 && s.size > 0 && s.included.fr !== "").toBe(true);
    expect(fcfa(35000, "en")).toBe("35,000 FCFA");
    expect(fcfa(35000, "fr")).toBe("35\u202f000 FCFA");
    const s = STANDS.find((x) => x.type === 3)!;
    expect(standMessage(s, SECTORS[1]!.fr, "fr")).toBe(
      "Bonjour, je souhaite réserver un stand pour la FIAME 2027. Type de stand : Type 3 (6 m², 50\u202f000 FCFA). Secteur : Énergie. Mon entreprise ou organisation : ",
    );
    expect(standMessage(s, SECTORS[1]!.en, "en")).toMatch(
      /^Hello, I would like to book a stand at FIAME 2027\. Stand type: Type 3 \(6 m², 50,000 FCFA\)\. Sector: Energy\./,
    );
    // never a sixth type nor « T3 » in what a visitor reads or sends
    for (const st of STANDS) {
      for (const l of ["fr", "en"] as const) {
        const texts = [standOption(st, l), standMessage(st, "x", l), st.included[l]];
        for (const x of texts) expect(x).not.toMatch(/\bT3\b|Type\s6/);
      }
    }
  });

  it("WhatsApp, catalogue and registration links; the map link is SSA's location (01/12)", () => {
    expect(waLink(SSA.whatsapp.wa, partnerMessage("Or", "fr"))).toMatch(
      /^https:\/\/wa\.me\/237621034348\?text=Bonjour%2C%20je%20souhaite%20devenir%20partenaire/,
    );
    expect(SSA.catalogue).toBe("https://wa.me/c/102736238506012");
    expect(registerLink("fiame")).toMatch(/^https:\/\/agenda\.cm\/events\/fiame-2027-/);
    // every Agenda CM link: the FIAME page only, with the campaign (21/11)
    for (const place of ["fiame", "exposants", "rappel", "pied"] as const) {
      const u = new URL(registerLink(place));
      expect(`${u.origin}${u.pathname}`).toBe(SSA.fiameEvent);
      expect(Object.fromEntries(u.searchParams)).toEqual({
        utm_source: "ssa-fiame",
        utm_medium: "site",
        utm_campaign: "fiame2027",
        utm_content: place,
      });
    }
    expect(SSA.mapsUrl).toMatch(/^https:\/\/www\.google\.com\/maps\//);
    // SSA's LinkedIn link of 21/11, no tracking parameter
    expect(SSA.linkedinUrl).toBe(
      "https://www.linkedin.com/in/foire-internationale-aux-m%C3%A9tiers-de-l-environnemen-fiame-1a4567416/",
    );
    expect(decodeURI(SSA.linkedinUrl)).toContain("aux-métiers-de-l-environnemen");
  });

  it("Agenda CM in the texts (21/11), never « agenda.cm »; its partner line", () => {
    const texts = [
      COMMON.registerVisitor,
      COMMON.footerRegistration,
      EXHIBIT.handledBy,
      REMINDER.title,
      REMINDER.body,
      REMINDER.button,
    ];
    for (const t of texts) {
      for (const l of ["fr", "en"] as const) expect(t[l]).not.toMatch(/agenda\.cm/i);
    }
    expect(COMMON.registerVisitor.fr).toBe("S'inscrire gratuitement");
    expect(COMMON.registerVisitor.en).toBe("Register for free");
    const ag = PARTNER_LIST.find((p) => p.logo === null)!;
    expect(ag.name.fr).toBe("Agenda\u00a0CM");
    expect(ag.description?.fr).toBe(
      frTypo(
        "Partenaire digital : inscriptions des visiteurs et diffusion du FIAME auprès des professionnels au Cameroun",
      ),
    );
    expect(ag.description?.en).toBe(
      "Digital partner: visitor registration and promotion of FIAME to professionals in Cameroon",
    );
  });

  it("SSA's corrections of 21/11 (FR and EN)", () => {
    const nb = (x: string) => x.replace(/[\u00a0\u202f]/g, " ");
    expect(nb(FIAME.venue.fr)).toBe(
      "Esplanade du complexe sportif du CIJ Douala, derrière la mairie de Douala 3ᵉ",
    );
    expect(FIAME.venue.en).not.toMatch(/Logbaba/);
    expect(nb(FIAME.subtitle.fr)).toBe(
      "4ᵉ édition de la Foire Internationale aux Métiers de l'Environnement",
    );
    const logo = PACK_ROWS.find((r) => r.label.fr === "Logo")!;
    expect(logo.values.platine.fr).toBe("Première position sur tous les supports");
    expect(logo.values.platine.en).toBe("Top position on all materials");
    expect(nb(EXHIBIT.noWhatsapp.fr)).toBe(
      "Pas de WhatsApp ? Appelez-nous au +237 657 099 795 ou au +237 621 034 348, ou écrivez à lafame2024@gmail.com.",
    );
    // the three strands of the « Programme global » poster, then the days
    expect(FIAME.strands.map((s) => s.title.fr)).toEqual([
      "FIAME Environnement",
      "FIAME Santé",
      "Meilleur projet écologique de la FIAME",
    ]);
    expect(FIAME.highlights).toHaveLength(6);
  });

  it("detailed programme (SSA's PDF of 24/11): five days, times, closing gala", () => {
    const nb = (x: string) => x.replace(/[\u00a0\u202f]/g, " ");
    expect(PROGRAMME.days.map((d) => nb(d.date.fr))).toEqual([
      "Mardi 1er juin 2027",
      "Mercredi 2 juin 2027",
      "Jeudi 3 juin 2027",
      "Vendredi 4 juin 2027",
      "Samedi 5 juin 2027",
    ]);
    expect(PROGRAMME.days.map((d) => d.slots.length)).toEqual([5, 7, 8, 8, 3]);
    // every slot has a time span in the right order
    for (const d of PROGRAMME.days) {
      for (const s of d.slots) {
        expect(s.from).toMatch(/^\d\d:\d\d$/);
        expect(s.to > s.from).toBe(true);
      }
    }
    const day1 = PROGRAMME.days[0]!;
    expect(nb(slotTime(day1.slots[0]!, "fr"))).toBe("8 h – 9 h");
    expect(slotTime(day1.slots[0]!, "en")).toBe("08:00–09:00");
    expect(nb(slotTime(PROGRAMME.days[1]!.slots[5]!, "fr"))).toBe("14 h 30 – 15 h 30");
    const day5 = PROGRAMME.days[4]!;
    expect(day5.slots[0]!.from).toBe("06:00");
    expect(day5.slots[2]!.items).toHaveLength(5);
    expect(PROGRAMME.awards).toHaveLength(15);
    expect(PROGRAMME.permanent).toHaveLength(6);
    expect(nb(PROGRAMME.everyDay.fr)).toContain("dépistage gratuit");
  });

  it("magazine extracts in page order; the book shown, ordered on SSA's WhatsApp", () => {
    expect(MAGAZINE.extracts.map((e) => e.page)).toEqual([6, 7, 33, 37]);
    expect(SSA.showBook).toBe(true);
    expect(BOOK.author.fr).toBe("NGONO MBIDA JULES JOËL");
    expect(BOOK.prices.map((p) => p.version)).toEqual(["numerique", "physique"]);
    expect(bookMessage("numerique", "fr")).toBe(
      "Bonjour, je souhaite commander le livre « QHSE : le choc du terrain » en version numérique (PDF par WhatsApp), à 5 000 FCFA.",
    );
    expect(bookMessage("physique", "en")).toBe(
      'Hello, I would like to order the book "QHSE : le choc du terrain", printed version, to order, at 7,500 FCFA.',
    );
    expect(waLink(SSA.whatsapp.wa, bookMessage("physique", "fr"))).toMatch(
      /^https:\/\/wa\.me\/237621034348\?text=Bonjour%2C%20je%20souhaite%20commander%20le%20livre/,
    );
    // the payment numbers of the visual are never written on the site
    const all = JSON.stringify({ BOOK, SPONSOR });
    expect(all).not.toMatch(/657\s?099\s?795|674\s?934\s?232|Orange Money|MoMo/);
  });

  it("official sponsor APQHSE: visual, five points, its logo", () => {
    expect(SPONSOR.title.fr.replace(/[\u00a0\u202f]/g, " ")).toBe("Parrains officiels");
    expect(SPONSOR.support).toHaveLength(5);
    expect(SPONSOR.logo).toBe("apqhse");
    expect(existsSync(`public/sites/ssa/partenaires/${SPONSOR.logo}.webp`)).toBe(true);
  });

  it("ACONOQ (founder 14/12): institutional partner with its logo and full name as alt, never a sponsor", () => {
    const plain = (x: string) => x.replace(/[\u00a0\u202f]/g, " ");
    const i = PARTNER_LIST.findIndex((p) => p.logo === "aconoq");
    expect(i).toBeGreaterThan(-1);
    const a = PARTNER_LIST[i]!;
    expect(PARTNER_LIST[i - 1]!.logo).toBe("minpmeesa");
    for (const l of ["fr", "en"] as const) {
      expect(plain(a.alt![l])).toBe("Agence congolaise de normalisation et de la qualité");
      expect(plain(a.name[l])).toBe("Agence congolaise de normalisation et de la qualité (ACONOQ)");
      expect(a.description).toBeUndefined();
    }
    expect(existsSync("public/sites/ssa/partenaires/aconoq.webp")).toBe(true);
    expect(SPONSOR.name.fr).toBe("APQHSE");
    expect(JSON.stringify([SPONSOR, MINEFOP])).not.toMatch(/ACONOQ|congolaise/i);
  });

  it("MINEFOP: in the sponsors' list beside APQHSE, with its logo; the text-only line is gone", () => {
    const plain = (x: string) => x.replace(/[\u00a0\u202f]/g, " ");
    expect(plain(MINEFOP.name.fr)).toBe(
      "Délégation régionale de l'Emploi et de la Formation professionnelle du Littoral (MINEFOP)",
    );
    expect(MINEFOP.name.en).toMatch(/^Littoral Regional Delegation .* \(MINEFOP\)$/);
    expect(MINEFOP.logo).toBe("minefop");
    expect(existsSync(`public/sites/ssa/partenaires/${MINEFOP.logo}.webp`)).toBe(true);
    expect(readFileSync("src/views/Partners.tsx", "utf8")).not.toMatch(/TECH_SUPPORT/);
    expect(readFileSync("src/site/content.ts", "utf8")).not.toMatch(
      /Avec l'accompagnement technique/,
    );
  });

  it("opening hours: Saturday 6 am to 8 pm, as in the programme", () => {
    const plain = (s: string) => s.replace(/[\u00a0\u202f]/g, " ");
    expect(plain(FIAME.dates.fr)).toBe(
      "du 1er au 5 juin 2027, de 8 h à 18 h, samedi de 6 h à 20 h",
    );
    expect(plain(FIAME.dates.en)).toBe("1 to 5 June 2027, 8 am to 6 pm, Saturday 6 am to 8 pm");
  });

  it("venue: SSA's location as a long Google Maps link, the way to find the CIJ, no spot yet", () => {
    expect(SSA.mapsUrl).toBe("https://www.google.com/maps/search/?api=1&query=4.037140%2C9.756440");
    expect(SSA.mapsUrl).not.toMatch(/goo\.gl/);
    const plain = (x: string) => x.replace(/[\u00a0\u202f]/g, " ");
    expect(plain(FIAME.venueAccess.fr)).toBe(
      "Le CIJ se trouve entre la Mairie de Douala 3ᵉ (Logbaba) et Camtel ; seule une rue pavée le sépare de la mairie.",
    );
    expect(plain(FIAME.venueAccess.en)).toMatch(
      /^The CIJ lies between .*Camtel; only a paved street/,
    );
    // the venue's own wording is unchanged
    expect(plain(FIAME.venue.fr)).toBe(
      "Esplanade du complexe sportif du CIJ Douala, derrière la mairie de Douala 3ᵉ",
    );
    expect(SSA.fiameSpot).toBeNull();
  });
});
