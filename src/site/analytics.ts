// Visits measured on Accept IT's Plausible instance (founder 08/12:
// stats.agenda.cm, site « ssa-fiame.cm », outbound links, downloads and forms
// ticked in Plausible). This Plausible version gives the site its own script:
// PLAUSIBLE_SRC and PLAUSIBLE_INIT are the code the founder gave on 08/12,
// exactly. The figures go into SSA's reports to its partners, so the script
// is loaded ONLY when location.hostname is ssa-fiame.cm (founder 08/12): never
// in Lovable's editor preview, on lovable.app, on ssa-fiame.acceptit.cm or
// locally. Plausible itself also skips robots and browsers with localStorage
// plausible_ignore.
export const PLAUSIBLE_HOST = "ssa-fiame.cm";

export const PLAUSIBLE_SRC = "https://stats.agenda.cm/js/pa-mCqT3ECNE4S1GxWQSifyP.js";

export const PLAUSIBLE_INIT =
  "window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};\n" +
  "  plausible.init()";

/**
 * The inline script of the head: on ssa-fiame.cm only, the founder's code
 * (the async script tag, then the init snippet); elsewhere nothing at all.
 */
export function plausibleLoader(): string {
  return (
    `if(location.hostname===${JSON.stringify(PLAUSIBLE_HOST)}){` +
    `var s=document.createElement("script");s.async=true;s.src=${JSON.stringify(PLAUSIBLE_SRC)};` +
    `document.head.appendChild(s);\n  ${PLAUSIBLE_INIT}\n}`
  );
}
