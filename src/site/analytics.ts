import { SSA } from "./ssa";

// Visits measured on Accept IT's Plausible instance (founder 08/12:
// stats.agenda.cm, site « ssa-fiame.cm », visits only; the events come in a
// later lot). The script is added only on the real domain: never on the
// preview (ssa-fiame.acceptit.cm), on lovable.app or locally. Plausible itself
// also skips localhost, robots and browsers with localStorage plausible_ignore.
export const PLAUSIBLE = {
  host: SSA.domain, // ssa-fiame.cm
  domain: SSA.domain,
  src: "https://stats.agenda.cm/js/script.js",
} as const;

/** The inline loader: adds the Plausible script only on PLAUSIBLE.host. */
export function plausibleLoader(): string {
  const { host, domain, src } = PLAUSIBLE;
  return (
    `(function(){if(location.hostname!==${JSON.stringify(host)})return;` +
    `var s=document.createElement("script");s.defer=true;s.src=${JSON.stringify(src)};` +
    `s.setAttribute("data-domain",${JSON.stringify(domain)});document.head.appendChild(s);})();`
  );
}
