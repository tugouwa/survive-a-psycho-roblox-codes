# Site memory

<!-- site-memory/1 -->

What this site's agents (the engineer, its repairs, the designer and the maker) decided and learned, so a mistake fixed once stays fixed.
Every build, repair and design run reads it first. It is your file: edit, add or delete any line, and add sections of your own.
One line per entry: `- date · what — why: reason (from where)`.
An owner decision that relays your words reads `- date · intent — owner's words: "…" — examples, not rules: … — why: …`: your words kept verbatim, the intent in one sentence, and what you named only as an example.

## Owner decisions
- 2026-12-22 · Owner instructed: no work between 14:00–18:00, resume after 18:00 (Asia/Shanghai), said 2026-12-22. Applied via scheduled pause at 14:00 and resume at 18:00 that day. — owner's words: "下午两点到六点不要工作。 晚上六点以后你再开始工作" — why: Owner set a working-hours window; future runs should respect a 14:00–18:00 quiet period unless the owner changes it. (from dijiang:turn_b4598521990744d2b4d9)

## Never do
_(none yet)_

## Product decisions
- 2026-12-21 · 本版全站免费、无注册无付费档；变现走广告方向（站长待定），站点核心承诺是每行码带状态章 + 核对日期 + 每周全表核对，修正竞品「列表标可用却失效」的痛点（ev_013）。 — why: 产品方案冻结；设计里的 statusStrip 印章、三态章 chip、收尾条动词均由此推出，后续运行不得添加付费入口文案或改掉核对节奏承诺。 (from run_9c6c8ebc-828-design)

## Open issues
_(none yet)_

## Lessons
- 2026-12-22 · The build check's alignment findings on this site (header at x=0, ss-hero/ss-band boxes at x=120/16 vs sections at x=156/32) are the deliberate layout, not a defect: bands and the header span the kit's `full` column whil — why: Re-measured every run and flagged as advisory ("unless the offset is a deliberate move"); shrinking the bands to the feature edge would break the approved band look without fixing any visitor-visible ragged edge. (from run_bef15ef7-2ce)
- 2026-12-22 · The codes board's tab selected state is styled from `.tab[aria-selected="true"]` in recipe-styles.ts — CodesBoard.tsx must keep role="tablist"/role="tab"/aria-selected (not buttons with aria-pressed), or the Working/Expi — why: The board was reworked in the 2026-12-22 build to the comp's always-visible tablist; the recipe targets the aria attribute, so a later refactor to plain buttons would pass the build while breaking the measured selected-state contrast. (from run_bef15ef7-2ce)
- 2026-12-22 · 深色台账面板上控件边线用 #a06a80（对 #2a1b23 ≥3:1），标签 hover 保持珊瑚填充、pressed 用 #e8584c 加深，不得向地面变淡；FAQ/区块间用间距分隔，不画细分隔线；monospace 仅限代码字符串，章印与表头用正文脸。 — why: 2026-12-22 首页渲染实测：搜索框边线 1.3:1、标签 hover 掉成禁用相、3 处 hairline、mono 越界，均为阻断级 measure_broken。 (from run_d4c80af6-f7b-design)
- 2026-12-21 · SERP origin comes from NEXT_PUBLIC_SITE_URL (production workers.dev survive-a-psycho-roblox-codes.tugouwudi.workers.dev until the owner picks a domain); after any origin change rebuild + redeploy and re-verify canonical, — why: The scaffold's placeholder shipsite-preview.dev host never resolves and an earlier deploy briefly served the old sitemap; canonicals pointed at a dead host. (from run_d4527b9c-2e8)
- 2026-12-21 · content/home.json rows carry each code's status as the third cell (cells[2]); CodesBoard derives it as (r.status ?? String(r.cells[2])).toLowerCase() — the `status` field on a row is optional despite what the type sugges — why: The board first rendered an empty table with Working 0/Expired 0 chips because r.status was undefined, leaving the default Working tab with no rows on the site's core tool. (from run_d4527b9c-2e8)
- 2026-12-21 · 本站（Survive a Psycho Codes）视觉方向是深梅紫夜色 #1c1118 + 珠瑚章印 #ff6b5e「Stamped ledger night」；taste 探针会把 aesthetic_direction 里含 ledger/stamp 字样的措辞误判为「暖纸腔」，属软性 advice，不必为过检改方向措辞。 — why: 最后一轮 check_design passes:true 但 advice 指向该措辞；实际设计非暖纸地面，改动会牵动已通过的 direction_basis 等字段。 (from run_9c6c8ebc-828-design)
