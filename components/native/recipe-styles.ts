// The site's visual recipe and its whole look, written by the design stage
// ("Stamped ledger night": deep plum night ground, coral stamp accent) and
// owned by the site's engineer from then on. PageRenderer inlines this string
// in every page's head, so it is the one sheet that always ships: tokens
// first, then chrome, the codes board, sections, forms and documents. No
// @import, no scripts, no rules that fetch or execute.
export const recipeStyles: string = `
:root{
  --background:#1c1118; --surface:#2a1b23; --surface-alt:#332029;
  --text:#f6eef1; --muted:#cdb6bf; --accent:#ff6b5e; --on-accent:#2a0f0e;
  --working:#45d483; --expired:#e3b6bf; --unconfirmed:#ffb454; --line:#4a2f3a;
  --radius:12px; --radius-s:8px;
  --display:'Anton','Arial Narrow',sans-serif;
  --body:'Atkinson Hyperlegible','Segoe UI',sans-serif;
  --mono:'Roboto Mono',ui-monospace,'Cascadia Mono',Consolas,Menlo,monospace;
}
html{background:var(--background);color:var(--text);font-family:var(--body);font-size:17px;line-height:1.6}
body{margin:0}
h1,h2,h3{font-family:var(--display);font-weight:400;letter-spacing:.01em;color:var(--text);line-height:1.15;text-wrap:balance}
h1{font-size:clamp(2.1rem,5vw,2.9rem);margin:.5em 0 .35em}
h2{font-size:1.8rem;margin:0 0 .35em}
h3{font-size:1.2rem;margin:0 0 .3em}
p{margin:.55em 0}
a{color:var(--accent)}
a:hover{color:#ff8f85}
img,svg{max-width:100%}
img{display:block}
code,.code-txt{font-family:var(--mono);font-weight:500}
a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible{outline:2px solid var(--unconfirmed);outline-offset:2px}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.skip-link{position:absolute;left:-100vw;top:0;z-index:60;background:var(--accent);color:var(--on-accent);font-weight:700;padding:10px 18px;border-radius:0 0 10px 0;text-decoration:none}
.skip-link:focus-visible{left:0}

/* Chrome */
.ss-header{border-bottom:1px solid var(--line);display:grid;grid-template-columns:var(--ss-lines)}
.ss-header-row{grid-column:feature;min-inline-size:0;min-height:64px;padding-block:10px;display:flex;align-items:center;gap:20px}
.ss-brand{display:flex;align-items:center;gap:10px;font-family:var(--display);font-size:1.05rem;color:var(--text);text-decoration:none;letter-spacing:.03em}
.ss-brand:hover{color:var(--text)}
.ss-brand-mark{width:30px;height:30px;flex:none}
.ss-header nav{margin-left:auto;display:flex;gap:18px}
.ss-header nav a{color:var(--text);text-decoration:none;font-weight:700;padding:8px 2px}
.ss-header nav a:hover{color:var(--accent);text-decoration:underline}
.ss-header nav a[aria-current="page"]{color:var(--accent);text-decoration:underline;text-underline-offset:4px}
.ss-footer{border-top:1px solid var(--line);margin-top:64px;padding:36px 0 44px;display:grid;grid-template-columns:var(--ss-lines)}
.ss-footer-row{grid-column:feature;min-inline-size:0;display:flex;flex-wrap:wrap;gap:36px}
.ss-footer h3{font-size:1rem;color:var(--muted);letter-spacing:.04em}
.ss-footer ul{list-style:none;margin:8px 0 0;padding:0}
.ss-footer li{margin-bottom:8px}
.ss-footer a{color:var(--text);text-decoration:none}
.ss-footer a:hover{color:var(--accent);text-decoration:underline}
.ss-footer a[aria-current="page"]{color:var(--accent)}
.foot-note{grid-column:feature;min-inline-size:0;margin:26px 0 0;color:var(--muted);font-size:.9rem}

/* Codes board */
.ss-hero{padding:34px 0 10px}
.ss-hero-head h1{color:var(--text);text-align:left;justify-self:start;margin:0 0 10px}
.ss-tool{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);margin-top:18px;overflow:hidden}
.stamp{display:inline-flex;align-items:center;gap:8px;border:2px dashed var(--accent);color:var(--accent);border-radius:8px;padding:6px 12px;font-weight:700;font-size:.85rem}
.ss-tool-top{display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding:16px 20px;border-bottom:1px solid var(--line)}
.ss-tool-top .stamp{font-family:var(--mono)}
.ss-search{flex:1 1 220px;display:flex}
.ss-search input{width:100%;background:var(--surface-alt);border:1px solid var(--line);border-radius:8px;color:var(--text);font:inherit;padding:10px 14px;min-height:48px;box-sizing:border-box}
.ss-search input::placeholder{color:var(--muted)}
.ss-search input:hover{border-color:#5d3c4a}
.ss-more{padding:0 20px}
.ss-more summary{display:inline-flex;align-items:center;gap:8px;width:max-content;max-width:100%;margin-top:12px;min-height:44px;box-sizing:border-box;padding:8px 14px;background:var(--surface-alt);border:1px solid var(--line);border-radius:8px;color:var(--muted);font:inherit;font-weight:700;cursor:pointer;list-style:none}
.ss-more summary::-webkit-details-marker{display:none}
.ss-more summary::after{content:"▾";font-size:.8rem}
.ss-more[open] summary::after{content:"▴"}
.ss-more summary:hover{border-color:#5d3c4a;color:var(--text)}
.ss-more .tabs{padding:10px 0 0}
.tabs{display:flex;gap:8px;flex-wrap:wrap;padding:14px 20px 0}
.tab{background:transparent;border:2px dashed var(--line);border-radius:8px;color:var(--muted);font:inherit;font-weight:700;padding:9px 14px;min-height:44px;cursor:pointer}
.tab:hover{border-color:#5d3c4a;color:var(--text)}
.tab .n{font-family:var(--mono);margin-left:6px}
.tab[data-on="1"]{border-style:solid}
.tab[data-s="working"][data-on="1"]{border-color:var(--working);color:var(--working)}
.tab[data-s="expired"][data-on="1"]{border-color:var(--expired);color:var(--expired)}
.tab[data-s="all"][data-on="1"]{border-color:var(--accent);color:var(--accent)}
.ss-table{width:100%;border-collapse:collapse;margin:12px 0 4px}
.ss-table caption{caption-side:top;text-align:left;color:var(--muted);font-size:.9rem;padding:6px 20px 0}
.ss-table th{font-family:var(--display);font-weight:400;letter-spacing:.04em;text-align:left;color:var(--muted);font-size:.95rem;padding:10px 20px;border-bottom:1px solid var(--line)}
.ss-table td{padding:12px 20px;border-bottom:1px solid var(--line);vertical-align:middle}
.ss-table tr.row:hover td{background:var(--surface-alt)}
.code-txt{color:var(--text);font-size:1rem}
.chip{display:inline-block;border:2px dashed currentColor;border-radius:6px;padding:3px 10px;font-weight:700;font-size:.8rem}
.chip.working{color:var(--working)}
.chip.expired{color:var(--expired)}
.chip.unconfirmed{color:var(--unconfirmed)}
.copy-btn{background:var(--surface-alt);color:var(--accent);border:1px solid var(--line);border-radius:8px;font:inherit;font-weight:700;padding:9px 16px;min-height:44px;cursor:pointer}
.copy-btn:hover{border-color:#ff7f74;color:#ff8f85;background:#3d2632}
.copy-btn:active{border-color:#e8584c;color:#e8584c}
.copy-btn[data-copied="1"]{background:var(--working);border-color:var(--working);color:#08130c}
tr.expired .code-txt{color:var(--muted);text-decoration:line-through}
tr.expired .copy-btn{background:var(--surface-alt);color:var(--muted);border:1px solid var(--line)}
tr.expired .copy-btn:hover{background:#3d2632;color:var(--text)}
.case-note,.nomatch{padding:10px 20px 0;color:var(--unconfirmed);font-size:.95rem;font-weight:700}
.nomatch{color:var(--muted);font-weight:400}
.link-btn{background:none;border:none;padding:2px;color:var(--accent);font:inherit;font-weight:700;text-decoration:underline;cursor:pointer;min-height:24px}
.table-note{padding:12px 20px 18px;color:var(--muted);font-size:.95rem}
.ss-hero-intro{max-width:760px;color:var(--muted);margin-top:16px}
.ss-hero-intro strong{color:var(--text)}
.cta-row{margin-top:16px;display:flex;gap:14px;flex-wrap:wrap;align-items:center}
.ss-primary{display:inline-flex;align-items:center;justify-content:center;background:var(--accent);color:var(--on-accent);border-radius:8px;padding:0 22px;font-weight:700;text-decoration:none;min-height:48px;line-height:1.5;box-sizing:border-box}
.ss-primary:hover{background:#ff7f74;color:var(--on-accent)}
.ss-primary:active{background:#e8584c}
.ss-secondary{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-height:48px;padding:0 20px;line-height:1.5;border-radius:8px;border:2px solid var(--accent);color:var(--accent);font-weight:700;text-decoration:none}
.ss-secondary:hover{color:#ff8f85;border-color:#ff8f85}

/* Sections */
.ss-section{padding:56px 0 0}
.ss-section.tight{padding-top:26px}
.ss-cols.single{grid-template-columns:1.1fr .9fr}
.ss-section h2{margin-bottom:6px}
.ss-lede{color:var(--muted);max-width:760px}
.ss-cols{display:grid;grid-template-columns:1.2fr .8fr;gap:36px;margin-top:22px;align-items:start}
.steps{list-style:none;margin:0;padding:0;counter-reset:st}
.steps li{counter-increment:st;background:var(--surface);border-radius:var(--radius);padding:16px 20px;margin-bottom:12px;position:relative;padding-left:58px}
.steps li::before{content:counter(st);position:absolute;left:18px;top:16px;font-family:var(--display);font-size:1.5rem;color:var(--accent)}
.steps h3{font-size:1.15rem;margin-bottom:2px}
.steps p{margin:0;color:var(--muted)}
.steps .ui{color:var(--text);font-weight:700}
.redeem-demo{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;background:var(--surface);border:2px dashed var(--accent);border-radius:var(--radius);padding:14px 18px;margin:18px 0 0}
.redeem-demo-game{font-weight:700;color:var(--text)}
.redeem-demo-box{display:inline-flex;align-items:center;gap:10px;background:var(--surface-alt);border:1px solid var(--line);border-radius:8px;padding:8px 14px}
.redeem-demo-prompt{color:var(--muted);font-size:.9rem}
.redeem-demo code{font-family:var(--mono,monospace);color:var(--text);font-weight:700}
.callout{background:var(--surface);border-radius:var(--radius);padding:18px 20px;margin-top:14px}
.callout h3{font-size:1.15rem}
.callout p{margin:4px 0 0;color:var(--muted)}
figure.plate{margin:0;background:var(--surface);border-radius:var(--radius);overflow:hidden;padding:14px 14px 12px;display:flex;flex-direction:column;gap:12px}
figure.plate svg{display:block;width:100%;height:auto;border-radius:var(--radius-s)}
figure.plate figcaption{padding:0;color:var(--muted);font-size:.85rem}
.gallery{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-top:22px}
.gallery figure{margin:0;background:var(--surface);border-radius:var(--radius-s);overflow:hidden}
.gallery svg{display:block;width:100%;height:auto}
.gallery figcaption{padding:8px 10px;color:var(--muted);font-size:.8rem}
.ss-faq details{background:var(--surface);border-radius:var(--radius);margin-bottom:10px;padding:0 20px}
.ss-faq summary{cursor:pointer;font-weight:700;padding:16px 0;min-height:44px;display:flex;align-items:center;color:var(--text)}
.ss-faq summary:hover{color:var(--accent)}
.ss-faq p{color:var(--muted);margin:0 0 16px}
.ss-closing{background:var(--surface);border-top:2px dashed var(--accent);margin-top:64px;padding:40px 24px;text-align:center}
.ss-closing h2{margin-bottom:8px}
.ss-closing p{color:var(--muted);max-width:640px;margin:0 auto 18px}

/* Contact form (the contact-message tool) */
.ss-form-card{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:22px 22px 24px;max-width:760px}
.ss-form{display:flex;flex-direction:column;gap:16px}
.field{display:flex;flex-direction:column;gap:6px}
.field>label{font-weight:700;color:var(--text)}
.field .hint{color:var(--muted);font-size:.85rem;margin:0}
.field input,.field select,.field textarea{background:var(--surface-alt);border:1px solid var(--line);border-radius:8px;color:var(--text);font:inherit;padding:10px 14px;min-height:48px;width:100%;box-sizing:border-box}
.field textarea{min-height:150px;resize:vertical}
.field input::placeholder,.field textarea::placeholder{color:var(--muted)}
.field input:hover,.field select:hover,.field textarea:hover{border-color:#5d3c4a}
.field select{appearance:none;background-image:url("data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%228%22%3E%3Cpath%20d%3D%22M1%201l5%205%205-5%22%20fill%3D%22none%22%20stroke%3D%22%23cdb6bf%22%20stroke-width%3D%222%22%2F%3E%3C%2Fsvg%3E");background-repeat:no-repeat;background-position:right 14px center;padding-right:38px}
.field [aria-invalid="true"]{border-color:var(--expired)}
.field-error{color:var(--expired);font-weight:700;font-size:.9rem;margin:0}
.form-status{min-height:1.6em;margin:2px 0 0;color:var(--muted);font-weight:700}
.form-status[data-ok="1"]{color:var(--working)}
.form-status[data-ok="0"]{color:var(--expired)}
.ss-form .ss-primary{border:none;cursor:pointer;font:inherit;font-weight:700;text-align:center}
.ss-form .ss-primary[aria-busy="true"]{opacity:.75;cursor:progress}

/* Legal and reading documents */
.ss-doc{max-width:var(--ss-measure,880px)}
.ss-doc .doc-meta{color:var(--muted);font-size:.95rem;margin:0 0 18px}
.ss-doc h2{margin-top:40px}
.ss-doc h2:first-of-type{margin-top:26px}
.ss-doc .ss-lede{margin-bottom:8px}
.ss-doc h3{margin-top:22px}

/* Responsive */
@media(max-width:900px){
  .ss-cols,.ss-cols.single{grid-template-columns:1fr}
  .gallery{grid-template-columns:repeat(2,1fr)}
  .ss-table th{display:none}
  .ss-table caption{display:block;padding:2px 12px 6px}
  .ss-table,.ss-table tbody,.ss-table tr,.ss-table td{display:block}
  .ss-table tr{background:var(--surface-alt);border-radius:10px;margin:10px 12px;padding:4px 0}
  .ss-table td{border-bottom:none;padding:8px 16px}
  .ss-table td::before{content:attr(data-label);display:block;color:var(--muted);font-size:.75rem;font-weight:700;margin-bottom:2px}
  .ss-table td.act::before{display:none}
  .ss-table td.act{display:flex;justify-content:flex-end}
  .copy-btn{width:100%}
  .ss-header-row > a.ss-brand{max-inline-size:66%}
  .ss-brand-name{font-size:.95rem}
  tr.expired .code-txt{display:inline-block}
}
@media(max-width:400px){
  .ss-header-row > a.ss-brand{max-inline-size:72%}
  .ss-brand-name{white-space:normal;font-size:.9rem;overflow:visible;text-overflow:clip}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
`;
