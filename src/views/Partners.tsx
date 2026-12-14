import { Check, Mail, MessageCircle } from "lucide-react";
import { AgendaCmLogo, ButtonLink, PageHero, Section, Steps, cx } from "@/components/site/ui";
import {
  PACK_NAME,
  PACK_ORDER,
  PACK_ROWS,
  PARTNER_LIST,
  PARTNERS,
  partnerMessage,
  MINEFOP,
  SPONSOR,
} from "@/site/content";
import { mailLink, SSA, waLink, type Lang } from "@/site/ssa";

const PACK_TOP: Record<string, string> = {
  platine: "bg-brand-deep text-white",
  or: "bg-yellow text-brand-deep",
  argent: "bg-[#d9dfdb] text-brand-deep",
  bronze: "bg-[#c98a4b] text-white",
};

export function Partners({ lang }: { lang: Lang }) {
  return (
    <>
      <PageHero title={PARTNERS.title[lang]} intro={PARTNERS.intro[lang]} />

      {/* « Parrain officiel : APQHSE » (founder 29/11): the visual, its five
          points as text; the logo slot shows the name until SPONSOR.logo */}
      <Section id="parrain" tone="soft" title={SPONSOR.title[lang]} intro={SPONSOR.intro[lang]}>
        <div className="mx-auto grid max-w-5xl items-start gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <img
            src="/sites/ssa/parrainage-apqhse.webp"
            alt={SPONSOR.visualAlt[lang]}
            width={820}
            height={1025}
            loading="lazy"
            className="mx-auto w-full max-w-md rounded-xl shadow-xl"
          />
          <div>
            {/* The sponsors' list (founder 02/12): APQHSE, then MINEFOP */}
            <ul className="grid gap-3">
              <li className="flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-line">
                <div className="flex h-20 w-28 shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-line">
                  {SPONSOR.logo ? (
                    <img
                      src={`/sites/ssa/partenaires/${SPONSOR.logo}.webp`}
                      alt={SPONSOR.name[lang]}
                      width={480}
                      height={357}
                      className="max-h-16 max-w-full object-contain"
                    />
                  ) : (
                    <span className="text-xl font-extrabold tracking-wide text-brand-deep">
                      {SPONSOR.name[lang]}
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-lg font-extrabold text-brand-deep">{SPONSOR.name[lang]}</p>
                  <p className="text-sm text-muted">{SPONSOR.fullName[lang]}</p>
                </div>
              </li>
              <li className="flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-line">
                <div className="flex h-20 w-28 shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-line">
                  {MINEFOP.logo && (
                    <img
                      src={`/sites/ssa/partenaires/${MINEFOP.logo}.webp`}
                      alt=""
                      width={400}
                      height={516}
                      loading="lazy"
                      className="max-h-16 max-w-full object-contain"
                    />
                  )}
                </div>
                <p className="font-bold leading-snug text-brand-deep">{MINEFOP.name[lang]}</p>
              </li>
            </ul>
            <h3 className="mt-6 font-bold uppercase tracking-wide text-brand">
              {SPONSOR.supportTitle[lang]}
            </h3>
            <ul className="mt-3 grid gap-2">
              {SPONSOR.support.map((s) => (
                <li key={s.fr} className="flex gap-2">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden />
                  <span>{s[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* One card per pack (phones scroll down, computers see 4 columns) */}
      <Section>
        <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PACK_ORDER.map((p) => (
            <li
              key={p}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-line"
            >
              <div className={cx("px-5 py-4 text-center", PACK_TOP[p])}>
                <h2 className="text-xl font-extrabold">{PACK_NAME[p][lang]}</h2>
                <p className="mt-1 text-lg font-bold">{PACK_ROWS[0]!.values[p][lang]}</p>
              </div>
              <dl className="flex-1 divide-y divide-line px-5">
                {PACK_ROWS.slice(1).map((r) => (
                  <div key={r.label.fr} className="py-3">
                    <dt className="text-xs font-bold uppercase tracking-wide text-brand">
                      {r.label[lang]}
                    </dt>
                    <dd className="mt-0.5 text-[15px]">{r.values[p][lang]}</dd>
                  </div>
                ))}
              </dl>
              <div className="p-5 pt-2">
                <ButtonLink
                  href={waLink(SSA.whatsapp.wa, partnerMessage(PACK_NAME[p][lang], lang))}
                  className="w-full"
                >
                  {PARTNERS.choose[lang]}
                </ButtonLink>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="soft" title={PARTNERS.howTitle[lang]}>
        <Steps items={PARTNERS.how.map((s) => s[lang])} />
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <ButtonLink
            href={waLink(SSA.whatsapp.wa, partnerMessage(PARTNERS.undefinedPack[lang], lang))}
          >
            <MessageCircle className="h-5 w-5" aria-hidden /> {PARTNERS.contactWa[lang]}
          </ButtonLink>
          <ButtonLink href={mailLink(SSA.fairEmail, PARTNERS.emailSubject[lang])} look="outline">
            <Mail className="h-5 w-5" aria-hidden /> {PARTNERS.email[lang]}
          </ButtonLink>
        </div>
      </Section>

      <Section title={PARTNERS.listTitle[lang]}>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {PARTNER_LIST.map((p) => (
            <li
              key={p.name.fr}
              className="flex flex-col items-center rounded-2xl bg-white p-4 text-center ring-1 ring-line"
            >
              <div className="flex h-24 w-full items-center justify-center">
                {p.logo ? (
                  <img
                    src={`/sites/ssa/partenaires/${p.logo}.webp`}
                    alt={p.alt ? p.alt[lang] : ""}
                    loading="lazy"
                    className="max-h-24 max-w-full object-contain"
                  />
                ) : (
                  <AgendaCmLogo />
                )}
              </div>
              <p className="mt-3 text-sm font-semibold leading-snug">{p.name[lang]}</p>
              {p.description && (
                <p className="mt-1 text-xs leading-snug text-muted">{p.description[lang]}</p>
              )}
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
