import { useRef, useState } from "react";
import { Check, ChevronDown, MessageCircle, ShoppingBag, X } from "lucide-react";
import { ButtonLink, PageHero, Section, Steps } from "@/components/site/ui";
import { BOOK, bookMessage, type BookVersion, COMMON, MAGAZINE } from "@/site/content";
import { SSA, waLink, type Lang } from "@/site/ssa";

const pageSrc = (n: number, mini = false) =>
  `/sites/ssa/magazine-n01-p${String(n).padStart(2, "0")}${mini ? "-mini" : ""}.webp`;

/**
 * « Extraits » (SSA 21/11): 4 pages, enlarged on touch in a <dialog>. Each
 * thumbnail is a plain link to the full page, so it still opens without
 * JavaScript or where <dialog> is missing.
 */
function Extracts({ lang }: { lang: Lang }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const shown = MAGAZINE.extracts.find((e) => e.page === open);
  const label = (page: number, caption: string) => `${MAGAZINE.page[lang]} ${page} · ${caption}`;
  return (
    <>
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {MAGAZINE.extracts.map((e) => (
          <li key={e.page}>
            <a
              href={pageSrc(e.page)}
              onClick={(ev) => {
                if (!dialog.current?.showModal) return;
                ev.preventDefault();
                setOpen(e.page);
                dialog.current.showModal();
              }}
              className="group block"
            >
              <img
                src={pageSrc(e.page, true)}
                alt={label(e.page, e.caption[lang])}
                width={440}
                height={611}
                loading="lazy"
                className="block aspect-[440/611] w-full rounded-lg bg-white object-cover shadow-md ring-1 ring-line transition-transform group-hover:scale-[1.02]"
              />
              <span className="mt-2 block text-center text-sm leading-snug">
                <span className="font-bold text-brand">
                  {MAGAZINE.page[lang]} {e.page}
                </span>{" "}
                · {e.caption[lang]}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(ev) => {
          // a tap outside the page (on the backdrop) closes it
          if (ev.target === ev.currentTarget) dialog.current?.close();
        }}
        aria-label={shown ? label(shown.page, shown.caption[lang]) : undefined}
        className="m-auto max-h-[100dvh] max-w-[min(100vw,48rem)] bg-transparent p-2 backdrop:bg-black/90"
      >
        {shown && (
          <figure className="relative">
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-brand-deep shadow-lg"
              aria-label={COMMON.close[lang]}
            >
              <X className="h-6 w-6" aria-hidden />
            </button>
            <img
              src={pageSrc(shown.page)}
              alt={label(shown.page, shown.caption[lang])}
              width={778}
              height={1080}
              className="mx-auto block max-h-[calc(100dvh-4.5rem)] w-auto rounded-lg bg-white"
            />
            <figcaption className="mt-2 text-center text-sm text-white">
              {label(shown.page, shown.caption[lang])}
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}

/** A list folded on phones (« Ce que vous allez découvrir »…): nothing cut. */
function Fold({ title, items }: { title: string; items: string[] }) {
  return (
    <details className="group rounded-xl bg-white ring-1 ring-line">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 font-bold text-brand-deep">
        {title}
        <ChevronDown
          className="h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-180"
          aria-hidden
        />
      </summary>
      <ul className="grid gap-2 px-4 pb-4">
        {items.map((it) => (
          <li key={it} className="flex gap-2">
            <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}

/** The book (founder 29/11): shown while SSA.showBook is true. */
function Book({ lang }: { lang: Lang }) {
  const [version, setVersion] = useState<BookVersion>("numerique");
  return (
    <Section tone="soft" title={BOOK.label[lang]}>
      <div className="mx-auto grid max-w-5xl items-start gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <img
          src="/sites/ssa/livre-qhse-presentation.webp"
          alt={BOOK.visualAlt[lang]}
          width={820}
          height={913}
          loading="lazy"
          className="mx-auto w-full max-w-md rounded-xl shadow-xl"
        />
        <div>
          <h3 className="text-center text-2xl font-extrabold leading-tight text-brand-deep md:text-left">
            {BOOK.title[lang]}
          </h3>
          {BOOK.inFrench[lang] && (
            <p className="mt-2 text-center text-muted md:text-left">{BOOK.inFrench[lang]}</p>
          )}
          <p className="mt-3 text-center text-lg md:text-left">
            <strong>{BOOK.author[lang]}</strong>
            <span className="block text-base text-muted">{BOOK.authorRole[lang]}</span>
          </p>
          <p className="mt-3 text-center font-bold italic text-brand md:text-left">
            {BOOK.motto[lang]}
          </p>
          <div className="mt-4 grid gap-3">
            {BOOK.intro.map((p) => (
              <p key={p.fr}>{p[lang]}</p>
            ))}
          </div>
          <div className="mt-5 grid gap-3">
            <Fold title={BOOK.learnTitle[lang]} items={BOOK.learn.map((x) => x[lang])} />
            <Fold title={BOOK.forTitle[lang]} items={BOOK.for.map((x) => x[lang])} />
            <details className="group rounded-xl bg-white ring-1 ring-line">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 font-bold text-brand-deep">
                {BOOK.aboutTitle[lang]}
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="px-4 pb-4">{BOOK.about[lang]}</p>
            </details>
          </div>
          <p className="mt-5 text-center font-semibold italic text-brand-deep">
            {BOOK.quote[lang]}
          </p>

          {/* Prices, availability, then the order on SSA's WhatsApp */}
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {BOOK.prices.map((p) => (
              <li key={p.version} className="rounded-2xl bg-yellow px-4 py-3 text-brand-deep">
                <span className="block text-sm font-semibold">{p.label[lang]}</span>
                <span className="text-xl font-extrabold">{p.price[lang]}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-center font-bold text-brand">{BOOK.release[lang]}</p>
          <fieldset className="mt-4 rounded-2xl bg-white p-4 ring-1 ring-line">
            <legend className="px-1 font-semibold text-brand-deep">{BOOK.choose[lang]}</legend>
            <div className="grid gap-2">
              {BOOK.prices.map((p) => (
                <label key={p.version} className="flex min-h-11 cursor-pointer items-center gap-3">
                  <input
                    type="radio"
                    name="book-version"
                    value={p.version}
                    checked={version === p.version}
                    onChange={() => setVersion(p.version)}
                    className="h-5 w-5 accent-[var(--color-brand)]"
                  />
                  <span>
                    {p.label[lang]} · <strong>{p.price[lang]}</strong>
                  </span>
                </label>
              ))}
            </div>
            <ButtonLink
              href={waLink(SSA.whatsapp.wa, bookMessage(version, lang))}
              className="mt-4 w-full"
            >
              <MessageCircle className="h-5 w-5" aria-hidden /> {BOOK.button[lang]}
            </ButtonLink>
          </fieldset>
        </div>
      </div>
    </Section>
  );
}

// The magazine is paid: the cover and 4 extract pages, as images, only. The
// PDF is never on the site, in the repository or in Supabase.
export function Magazine({ lang }: { lang: Lang }) {
  return (
    <>
      <PageHero title={MAGAZINE.title[lang]} />
      <Section>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <img
            src="/sites/ssa/magazine-n01-couverture.webp"
            alt={MAGAZINE.coverAlt[lang]}
            width={786}
            height={1079}
            className="mx-auto w-full max-w-sm rounded-lg shadow-xl"
          />
          <div className="text-center md:text-left">
            <p className="text-lg">{MAGAZINE.body[lang]}</p>
            <p className="mt-5 inline-flex rounded-full bg-yellow px-5 py-2 text-lg font-bold text-brand-deep">
              {MAGAZINE.priceLabel[lang]} : {MAGAZINE.price[lang]}
            </p>
            <div className="mt-6">
              <ButtonLink href={SSA.catalogue}>
                <ShoppingBag className="h-5 w-5" aria-hidden /> {COMMON.buyOnWhatsapp[lang]}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>
      <Section tone="soft" title={MAGAZINE.howTitle[lang]}>
        <Steps items={MAGAZINE.how.map((s) => s[lang])} />
      </Section>
      <Section title={MAGAZINE.extractsTitle[lang]} intro={MAGAZINE.extractsIntro[lang]}>
        <Extracts lang={lang} />
      </Section>
      {SSA.showBook && <Book lang={lang} />}
    </>
  );
}
