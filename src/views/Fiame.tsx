import {
  CalendarDays,
  Check,
  ChevronDown,
  HeartPulse,
  Leaf,
  MapPin,
  Play,
  Ticket,
  Trophy,
} from "lucide-react";
import { AgendaCmMark, ButtonLink, PageHero, Section } from "@/components/site/ui";
import { COMMON, EXHIBIT, FIAME, PROGRAMME, REMINDER, slotTime } from "@/site/content";
import { pagePath } from "@/site/pages";
import { registerLink, SSA, type Lang } from "@/site/ssa";
import { typo } from "@/site/typo";

const STRAND_ICON = { environnement: Leaf, sante: HeartPulse, projet: Trophy } as const;

function Actions({ lang, onDark = false }: { lang: Lang; onDark?: boolean }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
      <ButtonLink to={pagePath("stands", lang)} look={onDark ? "yellow" : "primary"}>
        {COMMON.bookStand[lang]}
      </ButtonLink>
      <ButtonLink href={registerLink("fiame")} look={onDark ? "light" : "outline"}>
        <AgendaCmMark className="h-5 w-5" /> {COMMON.registerVisitor[lang]}
      </ButtonLink>
      <ButtonLink to={pagePath("partners", lang)} look={onDark ? "light" : "outline"}>
        {COMMON.becomePartner[lang]}
      </ButtonLink>
    </div>
  );
}

export function Fiame({ lang }: { lang: Lang }) {
  const facts = [
    { icon: CalendarDays, label: FIAME.datesLabel[lang], value: FIAME.dates[lang] },
    {
      icon: MapPin,
      label: FIAME.venueLabel[lang],
      value: FIAME.venue[lang],
      note: FIAME.venueAccess[lang],
    },
    { icon: Ticket, label: lang === "fr" ? "Entrée" : "Admission", value: FIAME.free[lang] },
  ];
  return (
    <>
      <PageHero
        title={FIAME.title[lang]}
        subtitle={FIAME.subtitle[lang]}
        intro={FIAME.theme[lang]}
      />

      {/* Key facts and the poster */}
      <Section>
        <div className="grid items-start gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <ul className="grid gap-4">
              {facts.map((f) => (
                <li key={f.label} className="flex gap-4 rounded-2xl bg-brand-soft p-5">
                  <f.icon className="mt-0.5 h-6 w-6 shrink-0 text-brand" aria-hidden />
                  <div>
                    <p className="text-sm font-bold uppercase tracking-wide text-brand">
                      {f.label}
                    </p>
                    <p className="mt-0.5 text-lg font-semibold text-brand-deep">{f.value}</p>
                    {"note" in f && f.note && <p className="mt-1 text-[15px]">{f.note}</p>}
                  </div>
                </li>
              ))}
            </ul>
            {/* « Ouvrir dans Maps » (SSA.mapsUrl, null hides it) */}
            {SSA.mapsUrl && (
              <p className="mt-4 flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-brand" aria-hidden />
                <a
                  href={SSA.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand underline"
                >
                  {FIAME.openInMaps[lang]}
                </a>
              </p>
            )}

            <h2 className="mt-10 text-2xl font-extrabold text-brand-deep">
              {FIAME.whyTitle[lang]}
            </h2>
            <p className="mt-3 text-lg">{FIAME.why[lang]}</p>
            <p className="mt-4 rounded-xl border-l-4 border-yellow bg-white p-4 text-lg shadow-sm ring-1 ring-line">
              <strong className="text-brand-deep">{FIAME.goalLabel[lang]} :</strong>{" "}
              {FIAME.goal[lang]}
            </p>
          </div>
          <img
            src="/sites/ssa/fiame-affiche.webp"
            alt={lang === "fr" ? "Affiche de la FIAME 2027" : "FIAME 2027 poster"}
            width={852}
            height={1280}
            className="mx-auto w-full max-w-sm rounded-xl shadow-xl"
          />
        </div>
      </Section>

      {/* What's on: SSA's « Programme global » (21/11), three strands, then
          the other highlights */}
      <Section tone="soft" title={FIAME.programmeTitle[lang]}>
        <ul className="grid gap-5 lg:grid-cols-3">
          {FIAME.strands.map((st) => {
            const Icon = STRAND_ICON[st.key];
            return (
              <li
                key={st.key}
                className="flex flex-col rounded-2xl bg-white p-5 shadow-sm ring-1 ring-line"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-soft">
                    <Icon className="h-6 w-6 text-brand" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold leading-snug text-brand-deep">
                      {st.title[lang]}
                    </h3>
                    <p className="text-sm font-semibold italic text-brand">{st.tagline[lang]}</p>
                  </div>
                </div>
                <ul className="mt-4 grid gap-2">
                  {st.points.map((pt) => (
                    <li key={pt.fr} className="flex gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden />
                      <span>{pt[lang]}</span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        <h3 className="mt-10 text-center text-xl font-extrabold text-brand-deep">
          {FIAME.highlightsTitle[lang]}
        </h3>
        <ul className="mt-4 flex flex-wrap justify-center gap-2">
          {FIAME.highlights.map((h) => (
            <li
              key={h.fr}
              className="rounded-full bg-white px-4 py-2 font-semibold text-brand-deep shadow-sm ring-1 ring-line"
            >
              {h[lang]}
            </li>
          ))}
        </ul>
      </Section>

      {/* Detailed programme (SSA's PDF, founder 29/11): one fold per day,
          the first one open; <details> works without JavaScript */}
      <Section id="programme" title={PROGRAMME.title[lang]} intro={PROGRAMME.intro[lang]}>
        <p className="mx-auto mb-5 flex max-w-3xl items-start gap-3 rounded-2xl bg-brand-soft p-4 font-semibold text-brand-deep">
          <HeartPulse className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
          {PROGRAMME.everyDay[lang]}
        </p>
        <div className="mx-auto grid max-w-3xl gap-3">
          {PROGRAMME.days.map((d, i) => (
            <details
              key={d.date.fr}
              open={i === 0}
              className="group overflow-hidden rounded-2xl bg-white ring-1 ring-line"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-5 py-3">
                <span>
                  <span className="block font-extrabold text-brand-deep">{d.date[lang]}</span>
                  <span className="block text-sm font-semibold text-brand">{d.theme[lang]}</span>
                </span>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <ol className="divide-y divide-line border-t border-line">
                {d.slots.map((s) => (
                  <li
                    key={s.from + s.title.fr}
                    className="grid gap-1 px-5 py-3 sm:grid-cols-[9rem_1fr] sm:gap-4"
                  >
                    <p className="whitespace-nowrap font-bold text-brand">{slotTime(s, lang)}</p>
                    <div>
                      <p>{s.title[lang]}</p>
                      {s.by && <p className="mt-0.5 text-sm italic text-muted">{s.by[lang]}</p>}
                      {s.items && (
                        <ul className="mt-2 grid gap-1">
                          {s.items.map((it) => (
                            <li key={it.fr} className="flex gap-2">
                              <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden />
                              <span>{it[lang]}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </details>
          ))}
        </div>

        <div className="mx-auto mt-8 grid max-w-3xl gap-5 md:grid-cols-2">
          <div className="rounded-2xl bg-brand-soft p-5">
            <h3 className="font-extrabold text-brand-deep">{PROGRAMME.permanentTitle[lang]}</h3>
            <ul className="mt-3 grid gap-2">
              {PROGRAMME.permanent.map((a) => (
                <li key={a.fr} className="flex gap-2">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden />
                  <span>{a[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
          <details className="group rounded-2xl bg-white ring-1 ring-line">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-5 py-3 font-extrabold text-brand-deep">
              <span className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-brand" aria-hidden /> {PROGRAMME.awardsTitle[lang]}
              </span>
              <ChevronDown
                className="h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <ul className="grid gap-2 px-5 pb-5">
              {PROGRAMME.awards.map((a) => (
                <li key={a.fr} className="flex gap-2">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden />
                  <span>{a[lang]}</span>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </Section>

      {/* SSA's videos: a still and a link to YouTube, no player (weight) */}
      {/* « Recevez un rappel avant la foire » (founder 21/11): the FIAME
          page on Agenda CM */}
      <Section title={REMINDER.title[lang]} intro={REMINDER.body[lang]}>
        <div className="flex flex-col items-center gap-3">
          <ButtonLink href={registerLink("rappel")}>
            <AgendaCmMark className="h-5 w-5 rounded-[5px] ring-1 ring-white/70" />{" "}
            {REMINDER.button[lang]}
          </ButtonLink>
          <p className="text-sm text-muted">{EXHIBIT.handledBy[lang]}</p>
        </div>
      </Section>

      {/* The FIAME 2027 spot (founder 01/12): hidden until SSA.fiameSpot */}
      {SSA.fiameSpot && (
        <Section title={FIAME.spotTitle[lang]}>
          <div className="mx-auto max-w-3xl">
            {SSA.fiameSpot.kind === "file" ? (
              <video
                controls
                preload="none"
                playsInline
                poster={SSA.fiameSpot.poster}
                className="aspect-video w-full rounded-2xl bg-black shadow-md"
              >
                <source src={SSA.fiameSpot.src} />
              </video>
            ) : (
              <a
                href={`https://youtu.be/${SSA.fiameSpot.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden rounded-2xl shadow-md ring-1 ring-line"
              >
                <img
                  src={`/sites/ssa/video-${SSA.fiameSpot.id}.webp`}
                  alt={typo(lang, SSA.fiameSpot.title)}
                  width={640}
                  height={360}
                  loading="lazy"
                  className="block aspect-video w-full object-cover"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/15 transition-colors group-hover:bg-black/25">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 shadow-lg">
                    <Play className="ml-1 h-7 w-7 fill-brand text-brand" aria-hidden />
                  </span>
                </span>
              </a>
            )}
          </div>
        </Section>
      )}

      <Section tone="soft" title={lang === "fr" ? "En vidéo" : "On video"}>
        <ul className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
          {SSA.videos.map((v) => (
            <li key={v.id}>
              <a
                href={`https://youtu.be/${v.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-line"
              >
                <span className="relative block">
                  <img
                    src={`/sites/ssa/video-${v.id}.webp`}
                    alt=""
                    width={640}
                    height={360}
                    loading="lazy"
                    className="block aspect-video w-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/15 transition-colors group-hover:bg-black/25">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 shadow-lg">
                      <Play className="ml-1 h-7 w-7 fill-brand text-brand" aria-hidden />
                    </span>
                  </span>
                </span>
                <span className="block p-4 text-[15px] font-semibold leading-snug">
                  {typo("fr", v.title)}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-center text-sm text-muted">
          {lang === "fr" ? "Les vidéos s'ouvrent sur YouTube." : "Videos open on YouTube."}
        </p>
      </Section>

      <Section title={FIAME.previousTitle[lang]} intro={FIAME.previous[lang]}>
        <Actions lang={lang} />
        <p className="mt-6 text-center text-sm text-muted">{EXHIBIT.handledBy[lang]}</p>
      </Section>
    </>
  );
}
