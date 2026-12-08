// Visits measured on Accept IT's Plausible instance (founder 08/12:
// stats.agenda.cm, site « ssa-fiame.cm », outbound links, downloads and forms
// ticked in Plausible). This Plausible version gives the site its own script:
// the code below is the one the founder gave on 08/12, used exactly, in the
// <head> of every page (__root.tsx). The script is bound to the site
// ssa-fiame.cm by its name, so there is no data-domain attribute. Plausible
// itself skips localhost, robots and browsers with localStorage
// plausible_ignore.
export const PLAUSIBLE_SRC = "https://stats.agenda.cm/js/pa-mCqT3ECNE4S1GxWQSifyP.js";

export const PLAUSIBLE_INIT =
  "window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};\n" +
  "  plausible.init()";
