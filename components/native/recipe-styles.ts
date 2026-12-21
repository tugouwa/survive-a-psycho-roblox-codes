// The site's own visual recipe, written by the design stage and owned by the
// site's engineer from then on. PageRenderer links it in every page's <head>.
// The page's geometry is the platform's layout kit (app/frame.css); the site's
// look is this recipe and the styles its engineer writes. Rules that fetch,
// execute or cover the page are not allowed in it.
export const recipeStyles: string = ":root{\n  --background:#1c1118; --surface:#2a1b23; --surface-alt:#332029;\n  --text:#f6eef1; --muted:#c9aeb8; --accent:#ff6b5e; --on-accent:#2a0f0e;\n  --ok:#45d483; --warn:#ffb454; --dead:#e3b6bf; --line:#4a2f3a;\n  --radius:12px; --radius-s:8px;\n  --display:'Anton','Arial Narrow',sans-serif; --body:'Atkinson Hyperlegible','Segoe UI',sans-serif;\n}\nhtml{background:var(--background);color:var(--text);font-family:var(--body);font-size:17px;line-height:1.6;}\nh1,h2,h3{font-family:var(--display);font-weight:400;letter-spacing:.01em;color:var(--text);}\n \n \n \n \n \n@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;}}";
