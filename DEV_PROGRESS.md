# Kingdom Frontier 開發交接

2026-12-13：V0.4 原始碼已核實；V0.5 Alpha 本地專案已建立，核心引擎保留。GitHub Repository 已確認可寫入。遊戲檔案及測試文件待上傳，Pages 待啟用及實機驗收。

V0.1–V0.3 原始檔尚未取得。後續：正式童話美術、農田計分、困難及專家 AI、自訂規則、自動存檔、PWA。

## V0.5 Alpha 部署
已上傳 index.html、versions/v0.4.html、.nojekyll、robots.txt、美術規格及測試摘要。本地重新執行36組對局通過；遠端 HTML 已讀回。Pages 啟用及手機實機驗收待確認。測試程式尚未上傳。下一步：正式板塊美術與操作驗收。

## V0.5 Beta 1
使用者截圖確認 Alpha iPhone 載入。保存 Alpha；Beta 1 收合設定、橫向側欄、角色棋子與背景美化。前兩段核心腳本逐字一致，遠端 HTML 讀回一致。尚未執行 Beta 瀏覽器及完整對局測試；正式地形插畫仍待完成。

## V0.5 Beta 2
依使用者要求：所有合法位置顯示半透明板塊，點選預覽、重點切換合法角度、確認才落子、取消不落子。保存 Beta 1，核心腳本逐字一致，遠端讀回一致。尚未執行瀏覽器或對局測試；正式美術仍待完成。

## V0.5 Beta 3
使用者確認 Beta 2 點擊旋轉可用，確認按鈕太遠。改為板塊旁浮動確認及取消，靠邊自動調整位置；保留合法旋轉。備份 Beta 2，核心腳本一致，遠端讀回一致。瀏覽器與完整對局測試待完成。

### Beta 3 使用者驗收
2026-12-13：使用者確認新版操作成功。保留地圖合法板塊預覽、點擊切換合法方向及板塊旁確認/取消。下一階段集中正式童話地形美術；完整對局及跨裝置測試仍待完成。

## V0.6 Alpha
保存已驗收 Beta 3。僅替換 Canvas 地形繪製函式：立體屋頂、石牆、樹冠、草地紋理及道路細節。沿用12種地形、道路中心及城堡邊界；無外部素材或依賴。核心腳本逐字一致，遠端讀回一致。未執行瀏覽器/對局測試，正式插畫品質待驗收。

## V0.6 Beta
地圖人物占領：合法候選人物、選中金框、浮動確認與略過、無合法選項自動略過。核心腳本不變，Alpha 已備份，遠端讀回一致。候選人物採靜態半透明而非閃爍；瀏覽器及完整對局測試待完成。

## V0.6 Beta 2
使用者確認地圖人物畫面 OK，回合辨識不清。新增當前玩家色彩橫幅、操作階段及分數卡高亮。備份 Beta，核心不變，JS 語法及遠端讀回通過；實機及完整對局待驗收。

## V0.6 Beta 3
玩家可在設定中自訂名稱（真人及電腦，最多16字，新遊戲套用，暫不跨重整保存）。分數卡人物當前亮起、其他淡化，保留回合橫幅。核心不變，語法及遠端讀回通過，Beta 2 備份。實機及完整對局待測。

## V0.6 Beta 4
占領階段新增重放，撤回尚未結算板塊並保留原牌與回合；無合法占領時也保留略過及重放，不再自動結算。已結算回合不可撤回。核心腳本不變，語法及遠端讀回通過，40次撤回狀態比對通過。實機待驗收。

## V0.6 Beta 5
計分卡改為棋子剩餘/初始數量，設定新增3/5/7/10個棋子，預設7，新遊戲生效。沿用既有 Game supply 參數，核心不變。16組完整引擎對局、棋子範圍、語法、遠端讀回通過。使用者回報成功但截圖仍為 Beta 3，Beta 4 重放實機未能獨立確認。Beta 5 實機待驗收；下一步農田規則研究及美術。

## V0.6 Beta 6
依使用者要求隱藏重複回合橫幅，保留計分卡人物亮暗及當前玩家高亮、原有操作資訊。僅 CSS 與版本文字修改，語法及遠端讀回通過，Beta 5 備份。手機實機待驗收。

## V0.7 Phase 0
使用者接受 Beta 6 方向。已讀取現有12種板塊與 Game/Board 引擎，建立 docs/FARM_RULES.md 農田規則草案。下一步實作獨立農田拓撲與測試；本次未修改遊戲或執行新測試。

## V0.7 Phase 1
新增獨立 src/farm.js 農田角落分組、跨邊連通及終局計分原型；48旋轉組合及5項針對性斷言通過，保存 tests/farm-test.js。角落模型為暫定，城堡邊不跨接，尚需驗證城堡邊緣窄草地與美術一致性、更多合併及占領測試。未接入正式遊戲，index.html 不變。

## V0.7 Phase 2a
新增農田合法占領與占領紀錄 API，9項斷言通過，保存 farm-claim-test.js。棋子扣除及終局接入 Game 尚未實作；城堡邊角連通與美術一致性仍待驗證。正式 index.html 不變。

## V0.7 Phase 2b
新增獨立 farm-game adapter 與完整對局測試。16組36張板塊對局（2–5人、3/7棋子、開關）通過每回合棋子守恆。初次測試錯誤假設同回合不能回收道路/城堡棋子，改用守恆與農夫紀錄驗證。未接入正式 index；AI/UI及幾何仍待驗證。

## V0.7 Alpha UI preview
新增 preview/farm-alpha.html，農田預設關閉，真人候選橫躺農夫、點選確認及已占領顯示，沿用重放。JS語法及遠端讀回通過，尚未瀏覽器實測；AI仍只選道路城堡，農田幾何未定稿。正式 index 不變。

## V0.7 Beta 1 preview
使用者確認 Alpha 勾選農田後可占領。新增 farm-beta1 預覽，農田預設開啟；AI 在既有選牌位置後比較農田已完成城堡、連通大小、剩餘牌及棋子資源。16組AI完整對局守恆通過。尚非全局農田最佳化，未實機驗收。使用者要求完成後提供入門教學，規劃獨立互動教學。正式 index 不變。

## V0.7 Beta 2
依手機截圖修正候選人物重疊：44px觸控目標、49px中心間距搜尋、移位細線。極小視窗無可用位置時仍可能重疊；浮動選單遮擋與實機待驗證。語法及遠端讀回通過。獨立預覽，正式版不變。

## V0.8 Alpha 1
新增 preview/v08-alpha1.html，沿用 Beta 2 人物間距，新增道路、城堡、農田累計分數與終局明細（最高分並列皆標星）。16組AI完整對局、56名玩家，每回合總分與分類加總一致。農田關閉無農田分。語法及遠端讀回通過，實機待驗收；神殿及農田幾何校準未完成。正式版不變。

## V0.8 Alpha 2
新增神殿板塊、占領、周圍八格完成9分及終局部分計分、AI初步占領與分類明細。8組AI完整對局分數及棋子守恆通過。神殿暫用神字標記，牌組均勻分配13類，尚未校準比例；定向神殿測試與實機待補。正式版不變。

## V0.8 Alpha 3
固定比例牌組，依36/72/108總張數最大餘數分配後洗牌。比例為自訂初稿，非官方卡卡頌牌組。12組AI對局、分數及棋子守恆、神殿9分回收及防重複計分通過。結果 {"games":12,"discard":1,"temple":334,"deck72":{"straight":10,"bend":9,"roadend":5,"castle":9,"castlewide":7,"split":4,"meadow":4,"temple":6,"cross":2,"cityroad":7,"citycap":4,"cityfull":1,"junction":3}}。尚未比較舊牌組統計或完成實機平衡驗證，正式版不變。

## V0.8 Alpha 4
移除完整城堡虛假農田及相鄰城牆夾角，region容許不存在角落。60項定向檢查（52旋轉結構、8規則）通過；保存 tests/v08-rules-test.js。農田仍採角落抽象模型，畫面與城牆邊界尚未完全對齊，未做實機或全局回歸。正式版不變。

## V0.8 Alpha 5
依手機截圖回饋，農夫候選及已占領位置移至草地外角，已占領圖示縮至65%，避免與城堡重疊。核心規則未改，語法及遠端讀回通過。神殿維持神字；領地點擊高亮尚未實作，手機視覺待驗收。正式版不變。

## V0.8 Alpha 6
新增點擊已占領棋子查詢領地、相關板塊高亮、目前終局價值及各玩家棋子數量，空白取消。保留Alpha5定位。高亮目前為整張相關板塊而非精確地形輪廓；未做瀏覽器實機測試。語法與遠端讀回通過，正式版不變。

## V0.9 Alpha 1
使用者確認Alpha6實機通過。新增localStorage單一存檔、自動恢復棋盤、牌組、玩家、棋子、分數、待占領及畫面狀態，新遊戲覆蓋確認。136項序列化往返檢查通過；瀏覽器實機儲存待驗收。無跨裝置同步，正式版不變。

## V0.9 Alpha 2
首次預設4人/1真人/72張/7棋子/普通；四種快速設定僅修改設定表單，開始新局才生效，沿用Alpha1存檔鍵。四種配置AI完整對局且每回合序列化還原通過。新手採兒童難度，農田開啟。UI及既有瀏覽器存檔待實機驗收；進階AI未新增。正式版不變。

## 農田策略研究 R-FARM-01
Alpha2原始拓撲40局、4人72張7棋子、固定種子及輪換座位；農田/城堡/道路/均衡勝率30/26.25/18.75/25%，平均分36.375/36.725/34.35/35.175。結果保存 tests/farm-strategy-baseline.json。共用落子策略、僅改占領偏好，尚未修正拓撲，不能據此判定平衡。下一步修正拓撲並擴大至1000局，保存可重現測試程式。正式版未改。

Alpha2 小修：真人預設名稱改為玩家1、玩家2等，自訂名稱保留，電腦名稱及規則不變。

## V0.9 Alpha 2.1
手機直向雙欄精簡分數、橫向側欄23%最小160px、終局明細收合、分數顯示全部/僅真人/終局，立即生效且存檔；領地估值同步隱藏，舊預設真人名稱顯示遷移。困難/專家尚未實作。語法及遠端讀回通過，實機布局待驗收，農田研究及正式版未改。

## R-FARM-02 地形拓撲研究
依使用者確認，維持3分、不限制面積，先以自然地形平衡。建立 tests/farm-topology-v2.js 研究原型：每邊兩個草地接口、獨立農田群、明確相鄰城堡，修正三面城堡與道路接城堡分隔，分離城堡保留中間走廊。52旋轉接口檢查及2個連通案例通過。尚未整合遊戲、未驗證美術及1000局模擬；下一步加入完整跨板塊案例及策略對照。介面美術暫緩。

## R-FARM-03
新增18項農田案例測試：四方向完整/未完成城堡、道路終點繞行、城堡去重、平手及多數占領。保存 tests/farm-topology-scenarios.js。尚未整合遊戲及1000局模擬；維持3分及正式版。

## R-FARM-04 pilot
20 seeds × 2 topology versions, 4 AI normal, 72 tiles, 7 pieces, unchanged 3 points. Saved tests/farm-v2-pilot.js and .json. Score conservation checked. Pilot uses existing AI, not distinct strategies; not 1000 games. Next expand strategy comparison and validate topology geometry. Official unchanged.

## R-FARM-05
40 seeds × old/new = 80 games, rotating four claim preferences, same placement AI, 72 tiles, 7 pieces. Results {"old farm":{"n":40,"score":1741,"farm":705,"win":15.5},"old city":{"n":40,"score":1686,"farm":381,"win":8},"old road":{"n":40,"score":1565,"farm":381,"win":8},"old balanced":{"n":40,"score":1636,"farm":294,"win":8.5},"new farm":{"n":40,"score":1785,"farm":702,"win":12},"new city":{"n":40,"score":1730,"farm":462,"win":7},"new road":{"n":40,"score":1675,"farm":483,"win":10},"new balanced":{"n":40,"score":1757,"farm":441,"win":11}}. Saved tests/farm-strategy-v2.js and farm-strategy-v2-pilot.json. Not full strategic placement or 1000 games; official unchanged.

## Base72 Phase A inventory
User approved exact classic tile distribution, cancels 1000-game balance optimization; retain correctness tests. data/base72-reference.json records A-X counts (72 incl. one D start, 71 draw). Official PDF direct access failed; indexed official inventory confirms counts but does not expose sufficient geometry, so geometry fields remain null pending visual verification. No changes to playable version.

## 最新交接清單｜Base72
- 保留既有正式版及 v09-alpha21 預覽，不重建遊戲。
- 已完成農田八接口研究原型、72項案例檢查、40局拓撲及80局策略試驗；研究原型尚未整合。
- data/base72-reference.json 已保存24類72張數量；地形欄位尚未核實，禁止猜測。優先取得官方板塊圖鑑並逐張核對，含D起始板塊、徽章及神社接道路。
- 使用者取消1000局平衡最佳化；保留96方向及連通、計分、存檔、AI基本回歸測試。
- 農田每完整城堡3分，不限制面積；地形與美術一致。
- 下一步：24類地形資料→引擎整合與回歸→原創日系童話美術→全畫面浮動HUD→互動入門教學→PWA與實機驗收。
- 未經確認不更新正式版；每階段保存測試及遠端讀回。一般聊天繼續。

## Base72 Phase A2 — 2026-12-13
已取得2012 Big Box 官方圖鑑 B1（PDF第17頁）並逐張目視轉錄 A–X 的四邊、道路/城堡群、八接口農田群、相鄰城堡群、神社與徽章至 data/base72-reference.json。72張含D起始一張，神社6張，徽章8張。96旋轉結構檢查通過（接口覆蓋、無重複、城堡引用），遠端讀回一致，commit f24666f3595676919ab28b1fdff275eb27390b56。尚未進行跨板塊案例或引擎整合；結構檢查不能替代拓撲語義回歸。下一步沿用 v09-alpha21 的 Board/Game，接入新牌組、農田群與徽章計分，隔離存檔版本及預覽，保留原操作。正式 index.html 與既有預覽未改。


### Base72-B1 — isolated engine
- Added `engine/base72.js`: 24 types, 71 drawable tiles plus D start, rotated eight-port farm traversal, majority and unique completed-city scoring.
- Source readback verified. Runtime and UI integration pending; geometry visual review pending (L/O/P). Shield count correction: 10, not 8.
- Official and prior preview unchanged. Next: runtime regression, integrate Board/Game and renderer in independent preview.

### Base72-B2 integration candidate
- Created `preview/base72-b2.html` from alpha21, embedded Base72 engine, D start, shield scoring, eight-port farm claims, temple flags and isolated save key.
- Readback verified; runtime/browser tests not yet run. Renderer provisional (road junctions and city boundaries require visual review); L/O/P topology review pending. Do not promote to official.

### Base72-B3a structural regression
- Executed 293 independent inventory/rotation assertions; failures: 0.
- Added tests/base72-regression.js for Node runtime checks (not executed yet).
- Preview source inspected, browser execution and semantic topology review still pending. Official unchanged.

### Base72-B3b independent traversal checks
- road separation: PASS
- cross tile port: PASS
- opposite field excluded: PASS
- city adjacency: PASS
- unfinished city excluded: PASS
- Executed independent JS traversal against stored geometry, not the production module. Node/browser regression remains pending. No official changes.

### Phase C1a — topology-first art contract
- User confirmed Japanese storybook art and required castle shapes to match farm scoring topology. Retain Canvas/JS, no Phaser.
- Added data/base72-art-contract.json for all 24 tiles; full city edges, distinct city groups, fixed road width (32/256 provisional), farm flood-fill acceptance and rotation checks.
- Contract only: actual masks, L/O/P semantic review, production regression and art integration remain pending. Official unchanged.

### C1b mask candidate atlas
- Generated 24 raster-derived masks (128px prototype, road width 16px), flood-filled farm regions and compared edge-port partitions.
- 22/24 passed; failed: O, P. Candidate atlas assets/base72-mask-candidate.svg; not production art. City group separation and city adjacency not yet verified. Official unchanged.

### C1c official atlas review
- Reopened official 2012 Big Box rules page 17: https://cundco.de/media/a9/61/8d/1715104335/cc-1-0-bigbox-2012-rules.pdf#page=17 . O/P show diagonal NW city and SE curved road with continuous intervening field. Corrected candidate SVG O/P; independent raster approximation port test passed. SVG itself not rasterized/tested yet. Other 22 candidate masks unchanged; full visual equivalence, city groups, farm adjacency and production tests remain pending. Official unchanged.

### C1d independent mask symbols
- Extracted all 24 candidate masks into assets/base72-mask-symbols.svg, independent 128x128 viewBoxes, no labels, suitable for renderer prototyping.
- Candidate only: H/I city separation, exact SVG flood fill, adjacency and production regression remain unverified. Official unchanged.

### C2a storybook texture preview
- Added assets/base72-art-preview.svg: grass sprigs, warm masonry and sandy road patterns applied to existing candidate geometry, no geometry changes. Not final illustration or integrated gameplay. H/I separation and production regression still pending. Official unchanged.

### C2b illustrated vector preview
- Added assets/base72-art-preview-v2.svg with warm red-roof city buildings and shrine/torii details, using existing candidate geometry. 24 tiles processed; readback verified. Decorations not yet clipped to masks, topology and runtime not fully validated, not integrated. Official unchanged.

### C2c gameplay art integration candidate
- Corrected SVG extraction using nested group depth and A–X label assertions; exactly 24 assets embedded in preview/base72-c2.html. Canvas rotation and fallback painter; warm UI styling. Readback verified. Browser/runtime not executed; inherited geometry and engine issues remain. Official unchanged.

### C2.1 blank board repair
- Isolated Base72 module lexical declarations to prevent global types/tile redeclaration. Combined script syntax and full AI game executed successfully: {"done":true,"turns":71,"tiles":72,"points":[39,58,38,51]}. New preview/base72-c21.html; browser DOM and deployment still unverified. Official unchanged.

### C2.2 UI polish and diagnostics
- Added preview/base72-c22.html: board texture, tile outlines, active player styling, mobile score compactness, visible runtime error reporting. Combined syntax passed; 2–5 player AI smoke tests: [{"n":2,"done":true,"tiles":72,"turns":71,"discard":0},{"n":3,"done":true,"tiles":72,"turns":71,"discard":0},{"n":4,"done":true,"tiles":72,"turns":71,"discard":0},{"n":5,"done":true,"tiles":72,"turns":71,"discard":0}]. Browser not tested; art topology pending; official unchanged.

### C2.3 endgame polish
- Added preview/base72-c23.html with ranked score cards, shared ranks for ties, winner heading and category score bars. Combined syntax passed; four-player engine smoke test score totals matched category sums: [{"score":55,"sum":55},{"score":57,"sum":57},{"score":32,"sum":32},{"score":55,"sum":55}]. Browser UI not executed; official unchanged.

### C2.4 role marker polish
- Added preview/base72-c24.html with distinct Canvas markers for placed city knights, road travelers, farmers and temple clergy. Combined syntax passed; core scripts byte-identical to C2.3. Browser visual test pending; official unchanged.

### C2.5 tile texture refinement
- Added preview/base72-c25.html: all 24 embedded SVG textures refined with grass variation, masonry highlights and warmer roofs. Existing terrain paths unchanged; core scripts identical, combined syntax passed. Browser and topology validation pending; official unchanged.

### C2.6 interface polish
- Added preview/base72-c26.html: unified header, settings, draw panel, controls and compact landscape CSS; all JS byte-identical to C2.5 and combined syntax passed. Browser layout and terrain topology pending. Official unchanged.

### C2.7 sound and feedback
- Added preview/base72-c27.html: optional Web Audio tones for placement, claim, next draw, scoring and victory; default off, preference saved, user gesture unlock, reduced-motion placement flash. Combined syntax passed; core scripts unchanged. Safari audio and UI not tested; terrain topology pending. Official unchanged.

### C3.1 beginner guide
- Added preview/base72-c31.html: optional six-step contextual guide, manual navigation, auto advance on selection/placement/claim. Does not start or overwrite a game. Combined syntax passed; core scripts unchanged. Not a scripted practice scenario; browser validation pending. Official unchanged.

### C4.1 PWA preview
- Added isolated preview HTML, manifest and service worker. Core HTML and manifest precached; optional icon PNGs pending manual upload to assets/kingdom-icon-{180,192,512}.png. Cache handles exact preview resources only. JS syntax and readback passed; real offline/install tests pending. Official unchanged.

### C4.1 icon verification
- User uploaded all three approved PNG icons; GitHub base64 readback verified PNG signature and exact 180, 192, 512 square dimensions. Device installation and airplane-mode tests remain pending.

### C4.1 acceptance — 2026-12-13
- User confirmed all seven iPhone PWA checks passed: page, cache, home-screen install, icon, launch, airplane-mode play, save/restore. C4.1 iPhone acceptance complete. iPad/desktop not independently verified. Next C5: visual city/farm topology and scoring regression before release approval.

### C5 road claim report
- User screenshot shows apparent shared road at city-side T junction. L/W/X art lacks junction terminator despite independent road groups. Direct occupied straight-road extension regression passed (U+U, second claim blocked). Screenshot history not available, so exact move sequence unverified. Prioritize junction art and full topology audit before release.

### C5.1 junction art correction
- Added central terminator building to L/W/X embedded tile art; road geometry and engine unchanged. Direct occupied road extension blocked; independent road group counts 3/3/4 verified. New preview base72-c51.html with separate PWA resources. Visual Safari and offline retest pending; official unchanged.

### C5.2 completed city flags and score split
- Added one neutral gold flag per closed city region, independent of ownership; split city score into completed/incomplete, legacy saves show unclassified residual. Four-player full AI game passed city split reconciliation. Syntax and readback passed; Safari visual/offline retest pending. Official unchanged.

### C6.2 mandatory art geometry
- Added data/base72-art-constraints-c62.json derived from reference: 24 types/72 copies, per-city full edges and corners, separate group seams, road groups, farm ports/adjacency, shields and junction buildings. Structural validation and readback passed. Actual rendered art topology remains unverified; no game or official release changes.

### C6.3 art direction decision
- User approved using classic Carcassonne tile terrain silhouettes and wall/field boundaries as geometric references, redrawing original Japanese storybook artwork rather than copying original illustrations. Preserve A–X topology, corner coverage, shields and junction terminators. Validate against the illustrated inventory before accepting rendered assets. No new assets or release changes in this step.

### C6.3 reference silhouette draft
- Reopened 2012 official Big Box PDF page 17 and visually inspected A–X inventory. Added assets/c63-city-silhouette-draft.svg with 18 city-type draft vector silhouettes, including distinct H/I groups and filled C. City-only draft, not production art; road overlays, exact corner seam, pixel topology and farm adjacency validation pending. Official and preview game unchanged.

### C6.4 terrain overlay draft
- Added assets/c64-terrain-overlay-draft.svg with all 24 city/road overlays, junction and shrine markers. 48 city/road group count comparisons passed. Actual pixel flood-fill, edge coverage and farm adjacency not yet executed; draft not approved. Game unchanged.

### C6.5 raster audit
- Ran 128x128 approximate SVG raster flood-fill against all 24 reference farm port partitions. 24/24 pass; failures: . Report data/c65-farm-raster-audit.json. Exact SVG stroke rendering, city adjacency and seam validation remain pending. No game changes.

### C6.5b I seam correction
- Revised I city paths in assets/c65-terrain-overlay-revised.svg. Approximate 128px fill raster: one grass region, zero overlapping city interior pixels, expected eight port labels. Exact stroke raster and all-tile farm-city adjacency still pending. Game unchanged.

### C6.5c farm-city adjacency audit
- Approximate raster contact audit: 24/24 pass; failures none. Report data/c65-city-adjacency-audit.json. Exact SVG renderer validation remains pending; game unchanged.

### C6 direction correction — user confirmed
- Stop redesigning terrain and repeating deck research. Use existing C5.2 embedded tile art and engine as the baseline; preserve original geometry, city corners, road paths, farm topology and game behavior. Improve only textures, buildings and visual detail within existing shapes. Reject generated atlas and suspend C6.3–C6.5 replacement silhouettes. Verify visual changes against baseline, not a new rule model. No game changes in this step.

### C6.6a baseline-only texture refresh
- Created preview/base72-c66.html from C5.2, replacing only grass/stone/road SVG pattern definitions in 24 embedded tiles. All non-defs SVG content and all HTML/JS outside artSources byte-identical. Readback passed. Visual Safari test pending; preview inherits C5.2 PWA registration, so use online browser preview only, not install. Official unchanged. Texture refresh is procedural, not final hand-painted artwork.

### C6.6b real watercolor preview
- Added preview/base72-c66b.html from C5.2, loads assets/tile-U.webp and assets/tile-V-candidate.webp with original SVG fallback. Preview service worker registration disabled. Binary upload requires user action (connector text-only); assets not yet present or browser-tested. V candidate outlet calibration pending. Engine unchanged.

### C6.6b iPhone visual acceptance
- User screenshot confirms U/V watercolor WebP assets render on the board in multiple orientations alongside original tiles; restored game and visible markers retained. Visual quality target established. Road seam width/position still needs calibration; remaining 22 tile types pending. Screenshot is not a full gameplay regression. Official unchanged.


### C6.7 — 2026-12-13
- User approved 24 watercolor designs. Local calibrated WebP pack prepared under assets/base72-watercolor/; six representative city joins visually inspected, minor corner/texture seams remain. No exhaustive topology or device validation claimed.
- Created preview/base72-c67.html (commit 7e44428844aebe5b28d846bc3649f0e7b09b4a24), verified readback. C5.2 engine retained, external WebP with SVG fallback; preview PWA registration disabled pending asset caching validation.
- Pending user upload of 24 WebP assets, then browser and iPhone validation, PWA caching and release approval. Official index untouched.


### C6.8 — 2026-12-13
- User uploaded watercolor assets; A/M/X sampled as WebP RIFF files. Full 24-file verification pending (connector call limit).
- Created preview/base72-c68.html, removed extra Canvas tile outline, retained C5.2 engine and SVG fallback. Commit c66cabbfee9562800f8801e21be25d6a1ab1f33c, readback verified.
- Pending browser/iPhone visual and full asset validation, PWA caching and release approval. Official index unchanged.


### C6.9 — 2026-12-13
- preview/base72-c69.html: persist completed city scoring owners before claims are returned; shared winners get their colors, neutral/legacy unknown white. Flags 75% size, distributed by city size, capped at five unless needed for winners; throttled 180ms redraw, reduced motion respected. No scoring formula changes.
- Script syntax checks and GitHub readback passed; commit c238d12c464f96f09de1f4e2448968c3469b0c19. Runtime/device tests, flag raising effect, full asset checks, UI and PWA pending. Old saves cannot recover past city ownership. Official index untouched.


### V1.0 RC1
- Added preview/base72-rc1.html, storybook branding, compact header and collapsible help. Engine unchanged from C6.9.
- Added RC1 manifest and SW with required 29 resources (HTML, manifest, 24 WebP, 3 icons). Cache status checks all 29. Syntax and GitHub readback passed; actual deployment/cache and device validation pending. Preview SW scope overlaps previous previews; official root unaffected. Flag raising effect still pending. No official release.


### RC1 final animation and engine smoke tests
- Added staggered 650ms flag raising, 100ms per flag delay, reduced-motion support. Commit 3d69eeb3d36f92bc1687251589b6815033ad7fec; syntax and readback passed.
- Executed actual RC1 engine scripts for 2/3/4/5-player AI games, each 71 turns and 72 placed tiles, all finished; score breakdown reconciliation and serialized city owner roundtrip passed in all four. Completed city counts 11/10/10/9 respectively.
- Browser/iPhone visual, all-resource offline cache and release approval remain pending. Official index unchanged.


### V1.0 RC1 — user acceptance complete
- User explicitly reported PASS on all eight device acceptance items: UI, player flag colors, flag raising/waving, pan/zoom, full game/results, 29/29 offline cache, airplane-mode play, saved progress restoration.
- RC1 accepted; release ready. Official index remains unchanged pending explicit publication approval. No further feature expansion planned for V1.0.


### V1.0 official release
- Explicit user approval received after 8/8 RC1 device acceptance. Published root index.html (commit 14d94292536a31dc2abdd04ec94c201965f7d9a1), kingdom-v1.webmanifest and kingdom-v1-sw.js. Root-relative asset references corrected, separate release cache, root URL offline alias. No engine changes; existing save key retained.
- RC1 unchanged (SHA 8e11e6c8f6e9e2b1b841b6cac571e1d2b39cbc62); old root archived as preview/legacy-v06-beta6.html. Syntax and all changed-file readbacks passed.
- Public HTTP verification attempted but web tool could not access site/manifest; commit workflow lookup returned no runs. Deployment and production-scope offline behavior remain unverified, not a confirmed failure. User should open official URL and check V1.0 and 29/29 cache. Root SW scope includes preview paths, but fetch handler only intercepts production resources.
- V1.0 feature development frozen; future changes require separate maintenance or expansion phase.


### V1.0 compact tutorial layout
- User screenshot confirmed production V1.0 and 29/29 cached. Moved tutorial toggle beside offline/save status, saving a row; no gameplay changes. Root HTML commit ef137ec2d089f5e612f19324d868e2fc54654707, SW cache v2 commit e82c1fa081e0205653eccc3674ee160626b4b0a3. Syntax/readback passed; revised layout device check pending.


### V1.1 tutorial alpha
- Created preview/tutorial-v11-alpha.html, isolated six fixed lessons using unchanged V1.0 engine and existing WebP art. No localStorage writes or production changes. Engine fixture tests passed: road 3, shield city 8, temple 9, farm 3; placement and rotation legal. Preview JS syntax checked. Device interaction, on-tile claim markers, guidance animation and offline integration pending. Not released.

### V1.1 tutorial beta
- Added preview/tutorial-v11-beta.html with on-tile role selection and confirmation, dynamic hints, animated target and flags, score/return feedback, completed-level tracking. Engine unchanged. JS syntax and readback passed; actual browser interaction and offline integration pending. Official unchanged. Tutorial flags are illustrative, not ownership-aware.

### V1.1 native tutorial correction
- User rejected separate tutorial UI. Rebased preview/tutorial-v11-native.html on official V1.0 index, retaining Canvas, placement popups, same-cell legal rotation, claim layer, scoring and flags. Fixed fixtures, target restrictions and task validation added; no game save writes, no service worker registration. Syntax/readback passed; browser interaction and mobile layout unverified. Rotation lesson demonstrates native auto-legal orientation rather than manual rotation. Official unchanged.

### V1.1 tutorial scoring explanations
- Added preview/tutorial-v11-score.html from accepted native UI. Capture actual region cells, shields, temple occupancy and farm adjacent completed cities before settlement; display actual score delta and formula, role return timing. Executed all six fixed scenarios: road 3, city 8 (3 tiles + 1 shield), temple 9, farm 3; no score explanations on placement-only lessons. Syntax and readback passed. Device layout and PWA pending; production unchanged.

### V1.1 official release
- User explicitly approved native scoring tutorial release. Root index V1.1 links to tutorial.html; original game engine and save key unchanged. Tutorial has no game save writes. Existing manifest retained for installed PWA identity; release cache v3 includes 30 resources (added tutorial.html). Archived V1.0 as preview/legacy-v10.html with separate save key and disabled SW registration. Existing previews retained. Syntax and GitHub readback passed; live deployment and device offline test pending.

### V1.1 AI speed maintenance
- Added five AI turn delays (450/1000/2000/3000/5000 ms), default 2000 ms, persisted separately in localStorage; changing speed reschedules pending AI turn without restarting. No AI strategy or game save changes. Release cache v4, 30 resources unchanged. Syntax and readback passed; device timing and deployment pending.

### V1.1 AI camera follow
- Default-on persistent AI camera follow, actual newly placed tile detected by board key difference, eased pan at unchanged zoom, player-color outline until next placement, manual pan/zoom/center cancels animation, reduced-motion respected. Last AI pan may finish at human turn unless interrupted. Cache v5, 30 resources. Syntax/readback passed; browser animation and deployment pending. No rules changes.

### V1.1 endgame dialog
- Auto-open modal once per game (also on restored completed game), tied ranks and joint winners, player colors and scores; replay same settings, open settings for new game, close to inspect board, reopen ranking. Existing scoring and save format unchanged. Cache v6, 30 resources. Syntax/readback passed; device modal and replay behavior pending.

### V1.1 fixed rules and automatic supply
- User approved matrix 36:7/5/5/3, 72:7/7/7/7, 108:10/10/10/7 for 2–5 players. New games enforce matrix and farm scoring enabled; supply and farm controls disabled. Existing saved games retain their original rules until new game. Replay uses new fixed rules. All 12 matrix outputs and syntax/readback verified; device deployment pending. Cache v7.

### V1.1.1 cache visibility fix
- User screenshot showed previous settings despite 30/30. Repository v7 confirmed locked controls; deployment/cache cause not independently verified. Added visible V1.1.1 and r8, sync recommended supply after restore without changing active game, SW updateViaCache none and reload install/network no-store. Syntax/readback verified; live device pending.

### V1.1.2 settings polish
- User confirmed V1.1.1 screenshot r8 and 108/4 supply10. Grouped settings into match, names, preferences, two-column responsive layout; read-only supply summary, hidden original controls retain IDs and logic. Cache r9. Syntax, unique control IDs and readback passed; actual mobile layout pending. No gameplay changes.

### V1.1.3 claim controls obstruction
- User screenshot showed claim popup obscuring lower role markers. Moved claim actions into controls outside canvas; removed coordinate positioning; hidden outside claim phase. Cache r10. Syntax and readback passed; mobile layout pending. Tutorial page not yet changed.

### V1.1.4 floating claim controls
- User rejected fixed controls. Restored original floating popup, positioned 8px below lowest spread role marker; above markers if bottom space insufficient, clamped if neither fits. Cache r11. Syntax/readback passed; mobile edge cases pending. Tutorial unchanged.
