# Site memory

<!-- site-memory/1 -->

What this site's agents (the engineer, its repairs, the designer and the maker) decided and learned, so a mistake fixed once stays fixed.
Every build, repair and design run reads it first. It is your file: edit, add or delete any line, and add sections of your own.
One line per entry: `- date · what — why: reason (from where)`.
An owner decision that relays your words reads `- date · intent — owner's words: "…" — examples, not rules: … — why: …`: your words kept verbatim, the intent in one sentence, and what you named only as an example.

## Owner decisions
_(none yet)_

## Never do
_(none yet)_

## Product decisions
- 2026-12-21 · 本版全站免费、无注册无付费档；变现走广告方向（站长待定），站点核心承诺是每行码带状态章 + 核对日期 + 每周全表核对，修正竞品「列表标可用却失效」的痛点（ev_013）。 — why: 产品方案冻结；设计里的 statusStrip 印章、三态章 chip、收尾条动词均由此推出，后续运行不得添加付费入口文案或改掉核对节奏承诺。 (from run_9c6c8ebc-828-design)

## Open issues
_(none yet)_

## Lessons
- 2026-12-21 · SERP origin comes from NEXT_PUBLIC_SITE_URL (production workers.dev survive-a-psycho-roblox-codes.tugouwudi.workers.dev until the owner picks a domain); after any origin change rebuild + redeploy and re-verify canonical, — why: The scaffold's placeholder shipsite-preview.dev host never resolves and an earlier deploy briefly served the old sitemap; canonicals pointed at a dead host. (from run_d4527b9c-2e8)
- 2026-12-21 · content/home.json rows carry each code's status as the third cell (cells[2]); CodesBoard derives it as (r.status ?? String(r.cells[2])).toLowerCase() — the `status` field on a row is optional despite what the type sugges — why: The board first rendered an empty table with Working 0/Expired 0 chips because r.status was undefined, leaving the default Working tab with no rows on the site's core tool. (from run_d4527b9c-2e8)
- 2026-12-21 · 本站（Survive a Psycho Codes）视觉方向是深梅紫夜色 #1c1118 + 珠瑚章印 #ff6b5e「Stamped ledger night」；taste 探针会把 aesthetic_direction 里含 ledger/stamp 字样的措辞误判为「暖纸腔」，属软性 advice，不必为过检改方向措辞。 — why: 最后一轮 check_design passes:true 但 advice 指向该措辞；实际设计非暖纸地面，改动会牵动已通过的 direction_basis 等字段。 (from run_9c6c8ebc-828-design)
