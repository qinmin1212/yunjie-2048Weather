(function () {
    'use strict';

    /* =========================================================
       1. 天气链配置（22 级，索引即等级 0 ~ 21）
       ---------------------------------------------------------
       desc ：科普正文
       std  ：分级依据（标准号 + 原文阈值）
       note ：游戏化说明
       ---------------------------------------------------------
       依据标准：
       · GB/T 35224—2017《地面气象观测规范 天气现象》
       · GB/T 35222—2017《地面气象观测规范 云》
       · GB/T 28592—2012《降水量等级》
       · GB/T 20484—2017《冷空气等级》
       · GB/T 27957—2011《冰雹等级》
       · GB/T 40243—2021《龙卷风强度等级》
       · GB/T 19201—2006《热带气旋等级》
       ========================================================= */
    const CHAIN = [
        { name: '水汽', emoji: '💧', bg: '#f7fbfd', fg: '#8a9aa6', sky: 0,
          desc: '大气中以气态形式存在的水。它无色无味、看不见摸不着，却是云、雾、雨、雪共同的原料；水汽随气流上升遇冷凝结，才能形成后续的各类天气。',
          std: '大气成分描述：水汽是大气中含量变化最大的成分，在近地面空气中所占体积比例随温度、湿度变化，约为 0%~4%。',
          note: '水汽本身不是「天气现象」，而是所有天气的原料，故置于链的起点。' },

        { name: '轻雾', emoji: '🌫️', bg: '#eef4f8', fg: '#6f7f8b', sky: 0,
          desc: '由微小水滴或已湿的吸湿性微粒构成的灰白色稀薄雾幕，使水平能见度下降到 1 km 以上、10 km 以下。',
          std: 'GB/T 35224—2017 及气象观测规范：水平能见度在 1.0 km～10.0 km 之间记「轻雾」；<1.0 km 记「雾」。',
          note: '轻雾与雾按水平能见度区分，本链按能见度递减排列。' },

        { name: '雾', emoji: '🌫️', bg: '#e6edf2', fg: '#6f7f8b', sky: 0,
          desc: '悬浮在贴近地面大气中的大量微小水滴或冰晶的可见集合体，常呈乳白色，使水平能见度小于 1 km。雾与云的区别仅仅在于是否接触地面。',
          std: 'GB/T 35224—2017 附录 A.16：「雾 fog——悬浮在贴近地面的大气中的大量微小水滴（或冰晶）的可见集合体，常呈乳白色。雾和云的区别仅仅在于是否接触地面。」',
          note: '雾与云量无必然先后关系，此处按「近地面先聚集、再抬升成云」的游戏化顺序排列。' },

        { name: '晴/少云', emoji: '🌤️', bg: '#d3e6f6', fg: '#4d7595', sky: 0,
          desc: '云量很少的天气。气象观测把全天分为 10 等份目测云量，云占天空不到 1 成记总云量 0，1～2 成即为晴到少云。',
          std: 'GB/T 35222—2017：云量按天空十等分记录，无云或不足 0.5 成记「0」，占 1/10 记「1」，余类推，全遮蔽记「10」。天气预报口径：云量 0～10% 为晴，10%～30% 为少云，30%～70% 为多云，>70% 为阴。',
          note: '按国标云量观测口径与天气预报口径整理，晴/少云位于云量最少的一端。' },

        { name: '多云', emoji: '⛅', bg: '#b8d3e8', fg: '#3b6284', sky: 1,
          desc: '云量占天空 3 成至 7 成（30%～70%）时称多云。云由悬浮在大气中的大量微小水滴或冰晶组成，底部不接触地面。',
          std: 'GB/T 35222—2017 术语 2.1：「云 cloud——悬浮在大气中的大量微小水滴或冰晶或两者混合的可见聚合体，有时也包含一些较大的雨滴、冰粒和雪晶，其底部不接触地面。」',
          note: '' },

        { name: '阴', emoji: '☁️', bg: '#9aabb8', fg: '#f3f9fc', sky: 2,
          desc: '天空被云大范围遮蔽，总云量超过 7 成乃至 10 成，一般看不到太阳。多由大范围层状云（如雨层云、高层云）覆盖造成。',
          std: '天气预报口径：云量 >70% 为阴天。GB/T 35222—2017：天空完全为云遮蔽记「10」，遮蔽但从云隙可见蓝天记「10⁻」。',
          note: '' },

        { name: '毛毛雨', emoji: '💧', bg: '#8b9fb0', fg: '#f3f9fc', sky: 3,
          desc: '极细小的液态降水，雨滴直径小于 0.5 mm，稠密、飘浮，落地后不易激起波纹。由低而厚的层云或层积云中落下，常伴随阴天与轻雾。',
          std: 'GB/T 35224—2017 附录 A.2：「毛毛雨 drizzle——极细小而稠密的液态降水，雨滴直径 <0.5 mm，下降时在空中飘浮，不易分辨单个雨滴。」',
          note: '按观测规范以雨滴直径 <0.5 mm 定性区分，本链将其置于小雨之前。' },

        { name: '小雨', emoji: '🌦️', bg: '#7c91a4', fg: '#f3f9fc', sky: 3,
          desc: '雨滴清晰可见、下落缓慢，落在水面会激起波纹和水花，落在干地上只留下湿斑。',
          std: 'GB/T 28592—2012《降水量等级》表 1：小雨 12 h 降水量 0.1～4.9 mm，24 h 降水量 0.1～9.9 mm。',
          note: '按 GB/T 28592—2012，降雨共分 7 个等级：微量降雨（零星小雨）、小雨、中雨、大雨、暴雨、大暴雨、特大暴雨。' },

        { name: '中雨', emoji: '🌧️', bg: '#6c8296', fg: '#f3f9fc', sky: 3,
          desc: '雨落如线，雨滴不易分辨，落地四溅，屋檐有连续水滴声，洼地积水较慢。',
          std: 'GB/T 28592—2012：中雨 12 h 降水量 5.0～14.9 mm，24 h 降水量 10.0～24.9 mm。',
          note: '' },

        { name: '大雨', emoji: '🌧️', bg: '#5b7185', fg: '#eef6fc', sky: 4,
          desc: '雨势较强，雨滴落地四溅，水洼形成很快，能听到明显的哗哗雨声。',
          std: 'GB/T 28592—2012：大雨 12 h 降水量 15.0～29.9 mm，24 h 降水量 25.0～49.9 mm。',
          note: '' },

        { name: '暴雨', emoji: '🌧️', bg: '#4b6074', fg: '#eef6fc', sky: 4,
          desc: '降水强度很大，短时间内即可造成地面积水，容易引发城市内涝、山洪等灾害。气象上 1 h 降水量 ≥20 mm 即称「短时强降水」。',
          std: 'GB/T 28592—2012：暴雨 12 h 降水量 30.0～69.9 mm，24 h 降水量 50.0～99.9 mm。',
          note: '' },

        { name: '大暴雨', emoji: '🌧️', bg: '#3d5064', fg: '#eef6fc', sky: 4,
          desc: '极强的持续性降雨，往往由稳定水汽输送与强上升运动共同维持，易造成流域性洪水与严重积涝。',
          std: 'GB/T 28592—2012：大暴雨 12 h 降水量 70.0～139.9 mm，24 h 降水量 100.0～249.9 mm。',
          note: '' },

        { name: '特大暴雨', emoji: '⛈️', bg: '#324354', fg: '#e9f3fa', sky: 5,
          desc: '极端强降水，24 h 降水量达到 250 mm 及以上，极易引发山洪、泥石流、滑坡与城市严重内涝。',
          std: 'GB/T 28592—2012：特大暴雨 12 h 降水量 ≥140.0 mm，24 h 降水量 ≥250.0 mm。',
          note: '★ 真实大气中特大暴雨多由台风、强对流系统或地形抬升造成，并非「暴雨逐级合并再变雷暴」的固定阶段，本链为呈现强度递增而如此编排。' },

        { name: '雷暴', emoji: '⚡', bg: '#2b3a49', fg: '#ffe9a3', sky: 5,
          desc: '由积雨云产生的放电现象，常伴有闪电、雷鸣、阵风、强降水，有时会产生冰雹、下击暴流甚至龙卷风。',
          std: 'GB/T 40243—2021 术语 3.3：「对流性风暴 convective storm——由积雨云构成的天气系统，常伴有雷电、大风、强降水，有时会产生冰雹、下击暴流甚至龙卷风。」',
          note: '雷暴与暴雨常同时出现，本链按「先降水强度递增、再出现强对流」的游戏化顺序编排。' },

        { name: '冰雹', emoji: '🧊', bg: '#25333f', fg: '#cfe9ff', sky: 5,
          desc: '从对流云中降落的固态降水物，呈球状或不规则块状，由透明冰层与不透明冰层交替组成，直径一般在 5 mm 以上。按最大直径分为小冰雹、中冰雹、大冰雹、特大冰雹四级。',
          std: 'GB/T 27957—2011《冰雹等级》表 1：小冰雹 D<5 mm；中冰雹 5 mm≤D<20 mm；大冰雹 20 mm≤D<50 mm；特大冰雹 D≥50 mm。',
          note: '冰雹与龙卷风同属强对流产物，二者是「并列」关系而非前后阶段，本链仅按强度递增排列。' },

        { name: '龙卷风', emoji: '🌪️', bg: '#1e2933', fg: '#e9f2f8', sky: 5,
          desc: '从积状云底延伸到陆面或水面的快速旋转空气柱，常表现为漏斗状云体。我国按地面最大阵风风速分为弱、中、强、超强四个等级。',
          std: 'GB/T 40243—2021《龙卷风强度等级》表 1：弱 Vmax≤38 m/s；中 38<Vmax≤49 m/s；强 49<Vmax≤74 m/s；超强 Vmax>74 m/s。对应 EF0 及以下 / EF1 / EF2～EF3 / EF4～EF5。',
          note: '★ 龙卷风不属于热带气旋的发展阶段。本链把它排在冰雹之后、热带低压之前，只为「破坏力递增」的游戏化编排，真实大气中两者并无演化关系。' },

        { name: '热带低压', emoji: '🌊', bg: '#1a242e', fg: '#e9f2f8', sky: 5,
          desc: '生成于热带或副热带洋面上、具有有组织对流和确定气旋性环流的非锋面性涡旋，是热带气旋六个等级中的最低一档。',
          std: 'GB/T 19201—2006 表 1：热带低压（TD）底层中心附近最大平均风速 10.8～17.1 m/s，即风力 6～7 级。',
          note: '★ 从这里起是「热带气旋」自身的发展链，与前面的龙卷风无演化关系。' },

        { name: '热带风暴', emoji: '🌬️', bg: '#16202a', fg: '#e9f2f8', sky: 5,
          desc: '热带气旋的第二档，中心附近最大平均风速 17.2～24.4 m/s（8～9 级）。达到此强度的热带气旋开始获得国际编号与命名。',
          std: 'GB/T 19201—2006 表 1：热带风暴（TS）17.2～24.4 m/s，风力 8～9 级。',
          note: '' },

        { name: '强热带风暴', emoji: '🌀', bg: '#131b22', fg: '#e9f2f8', sky: 6,
          desc: '热带气旋第三档，中心附近最大平均风速 24.5～32.6 m/s（10～11 级），风雨影响范围明显扩展。',
          std: 'GB/T 19201—2006 表 1：强热带风暴（STS）24.5～32.6 m/s，风力 10～11 级。',
          note: '' },

        { name: '台风', emoji: '🌀', bg: '#101820', fg: '#e9f2f8', sky: 6,
          desc: '热带气旋第四档，中心附近最大平均风速 32.7～41.4 m/s（12～13 级）。生成于西北太平洋和南海的强热带气旋在我国习惯称「台风」。',
          std: 'GB/T 19201—2006 表 1：台风（TY）32.7～41.4 m/s，风力 12～13 级。',
          note: '' },

        { name: '强台风', emoji: '🌀', bg: '#0a0f14', fg: '#ffffff', sky: 6,
          desc: '热带气旋第五档，中心附近最大平均风速 41.5～50.9 m/s（14～15 级），可拔树倒屋、掀翻车辆，登陆时破坏严重。',
          std: 'GB/T 19201—2006 表 1：强台风（STY）41.5～50.9 m/s，风力 14～15 级。',
          note: '' },

        { name: '超强台风', emoji: '🌀', bg: '#05080b', fg: '#ffd8d8', sky: 6,
          desc: '我国热带气旋分级中的最高一档，底层中心附近最大平均风速 ≥51.0 m/s，即风力 16 级或以上。',
          std: 'GB/T 19201—2006 表 1：超强台风（SuperTY）底层中心附近最大平均风速 ≥51.0 m/s，即风力 16 级或以上。',
          note: '我国分档止于「超强台风」；国际上另有「超级台风」等说法，分档口径与国标不同，不要混用。' }
    ];

    /* =========================================================
       2. 天色：按最高等级在 7 个锚点间连续插值
       ========================================================= */
    const SKY = [
        { top: '#8ec9f0', bot: '#dcf3cd', ink: '#1f3a4c' },
        { top: '#9dc2dd', bot: '#e3edf3', ink: '#24404f' },
        { top: '#85939f', bot: '#c4cdd5', ink: '#10222f' },
        { top: '#5c7488', bot: '#9dadb9', ink: '#0b1a24' },
        { top: '#3a4f63', bot: '#6b8194', ink: '#eef6fb' },
        { top: '#1b2733', bot: '#3a4b5b', ink: '#e8f2f9' },
        { top: '#04070a', bot: '#131a22', ink: '#f0f6fb' }
    ];

    const MAX_LEVEL = CHAIN.length - 1;
    const KEY_BEST  = 'yunJie.bestLevel.v1';
    const KEY_SCORE = 'yunJie.bestScore.v1';
    const SPAWN_P_LOW = 0.85;

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    /* =========================================================
       3. 主体
       ========================================================= */
    class WeatherGame {
        constructor() {
            this.boardEl   = document.getElementById('board');
            this.gridEl    = document.getElementById('grid');
            this.tilesEl   = document.getElementById('tiles');
            this.skyEl     = document.getElementById('sky');
            this.scoreEl   = document.getElementById('score');
            this.scoreBoxEl = document.getElementById('scoreBox');
            this.bestScoreEl = document.getElementById('bestScore');
            this.bestEl    = document.getElementById('best');
            this.overlayEl = document.getElementById('overlay');
            this.ovTitle   = document.getElementById('ovTitle');
            this.ovText    = document.getElementById('ovText');
            this.ovRow     = document.getElementById('ovRow');
            this.cardEl    = document.getElementById('card');
            this.cardEmoji = document.getElementById('cardEmoji');
            this.cardTitle = document.getElementById('cardTitle');
            this.cardTier  = document.getElementById('cardTier');
            this.cardText  = document.getElementById('cardText');
            this.legendEl  = document.getElementById('legend');
            this.sheetEl   = document.getElementById('sheet');
            this.sheetListEl = document.getElementById('sheetList');
            this.sheetTitleEl = document.getElementById('sheetTitle');
            this.detailEl  = document.getElementById('detail');
            this.detailSlot = document.getElementById('detailSlot');
            this.toastEl   = document.getElementById('toast');
            this.btnUndo   = document.getElementById('btnUndo');
            this.rewardEl  = document.getElementById('reward');
            this.btnDonate = document.getElementById('btnDonate');
            this.btnRewardClose = document.getElementById('rewardClose');

            this.grid      = [];
            this.tileEls   = new Map();
            this.tileSeq   = 0;
            this.ghosts    = [];
            this.history   = [];
            this.skyIndex  = -1;
            this.skyLayer  = null;
            this.cardLevel = 0;
            this.cell      = 80;
            this.gap       = 10;
            this.score     = 0;
            this.won       = false;
            this.over      = false;
            this.paused    = false;
            this.brokeRecord = false;
            this._toastTimer = null;

            this.bestLevel = this._loadNum(KEY_BEST, 0, MAX_LEVEL);
            this.bestScore = this._loadNum(KEY_SCORE, 0, 1e9);
            this.bestScoreEl.textContent = this.bestScore;

            this.buildGrid();
            this.buildLegend();
            this.buildSheet();
            this.bindInput();

            document.getElementById('btnNew').addEventListener('click', () => this.newGame());
            document.getElementById('btnAll').addEventListener('click', () => this.openSheet());
            document.getElementById('sheetClose').addEventListener('click', () => this.closeSheet());
            this.btnUndo.addEventListener('click', () => this.undo());
            this.sheetEl.addEventListener('click', ev => {
                if (ev.target.hasAttribute('data-close')) this.closeSheet();
            });

            this.btnDonate.addEventListener('click', () => this.openReward());
            this.btnRewardClose.addEventListener('click', () => this.closeReward());
            this.rewardEl.addEventListener('click', ev => {
                if (ev.target.hasAttribute('data-close-reward')) this.closeReward();
            });

            this.cardEl.addEventListener('click', () => this.openDetail(this.cardLevel));
            this.cardEl.addEventListener('keydown', ev => {
                if (ev.key === 'Enter' || ev.key === ' ') {
                    ev.preventDefault();
                    this.openDetail(this.cardLevel);
                }
            });

            this.updateLayout();
            this.newGame();

            window.addEventListener('load', () => { this.updateLayout(); this.render(); });
        }

        _loadNum(key, min, max) {
            let v = 0;
            try { v = parseInt(localStorage.getItem(key) || String(min), 10); } catch (e) { v = min; }
            if (!Number.isFinite(v) || v < min || v > max) v = min;
            return v;
        }
        _save(key, val) { try { localStorage.setItem(key, String(val)); } catch (e) { /* 忽略存储失败 */ } }

        /* ---------------- 初始化 ---------------- */
        buildGrid() {
            for (let i = 0; i < 16; i++) this.gridEl.appendChild(el('div', 'cell'));
        }

        buildLegend() {
            CHAIN.forEach((cfg, i) => {
                const item = el('div', 'legend-item');
                item.setAttribute('role', 'listitem');
                item.setAttribute('data-i', String(i));
                item.appendChild(el('span', 'e', cfg.emoji));
                item.appendChild(el('span', 'n', cfg.name));
                item.addEventListener('click', () => this.openDetail(i));
                this.legendEl.appendChild(item);
            });
            this.legendEl.setAttribute('role', 'list');
        }

        /* ---------------- 全部天气卡 ---------------- */
        buildSheet() {
            this.sheetListEl.innerHTML = '';
            this.sheetTitleEl.textContent = '天气全览 · ' + CHAIN.length + ' 级';
            CHAIN.forEach((cfg, i) => {
                const row = el('div', 'wcard');
                row.dataset.level = String(i);
                row.setAttribute('role', 'listitem');

                const b = el('div', 'b');
                const t = el('div', 't');
                t.appendChild(el('span', 'n', cfg.name));
                t.appendChild(el('span', 'lv', '第 ' + (i + 1) + ' 级'));
                const lock = el('span', 'lock');
                t.appendChild(lock);
                b.appendChild(t);
                b.appendChild(el('div', 'd', cfg.desc));

                row.appendChild(el('div', 'e', cfg.emoji));
                row.appendChild(b);
                row.addEventListener('click', () => this.openDetail(i));
                this.sheetListEl.appendChild(row);
            });
            this.refreshSheet();
        }

        refreshSheet() {
            if (!this.sheetListEl) return;
            Array.from(this.sheetListEl.children).forEach(row => {
                const i = Number(row.dataset.level);
                const done = i <= this.bestLevel;
                row.classList.toggle('done', done);
                row.classList.toggle('locked', !done);
                const lock = row.querySelector('.lock');
                if (lock) lock.textContent = done ? '已达成' : '未解锁';
            });
            const items = this.legendEl.children;
            for (let i = 0; i < items.length; i++) {
                items[i].classList.toggle('on', i <= this.bestLevel);
            }
            this.bestEl.textContent = CHAIN[this.bestLevel].name;
        }

        openSheet() {
            if (this.boardMax() > this.bestLevel) this.updateHud();
            this.refreshSheet();
            this.sheetEl.classList.add('show');
            this.sheetEl.setAttribute('aria-hidden', 'false');
        }
        closeSheet() {
            this.sheetEl.classList.remove('show');
            this.sheetEl.setAttribute('aria-hidden', 'true');
        }

        /* ---------------- 详情 ---------------- */
        openDetail(level) {
            const cfg = CHAIN[level];
            const done = level <= this.bestLevel;

            const panel = el('div', 'sheet-panel');
            panel.appendChild(el('div', 'sheet-bar'));

            const head = el('div', 'sheet-head');
            head.appendChild(el('div', 'sheet-title', '天气卡 · 详情'));
            const closeBtn = el('button', 'sheet-close', '✕');
            closeBtn.type = 'button';
            closeBtn.setAttribute('aria-label', '关闭');
            closeBtn.addEventListener('click', () => this.closeDetail());
            head.appendChild(closeBtn);
            panel.appendChild(head);

            const body = el('div', 'detail-body');
            const hero = el('div', 'detail-hero');
            hero.appendChild(el('div', 'e', cfg.emoji));
            const heroInfo = el('div');
            heroInfo.appendChild(el('div', 'n', cfg.name));
            const lv = el('div', 'lv', '第 ' + (level + 1) + ' 级 / 共 ' + CHAIN.length + ' 级 · ');
            const state = el('span', '', done ? '已达成' : '未解锁');
            if (done) state.style.color = '#c99a2e';
            lv.appendChild(state);
            heroInfo.appendChild(lv);
            hero.appendChild(heroInfo);
            body.appendChild(hero);

            const addSection = (title, text) => {
                const section = el('div', 'detail-section');
                section.appendChild(el('h4', '', title));
                section.appendChild(el('p', '', text));
                body.appendChild(section);
            };
            addSection('科普', cfg.desc);
            addSection('国标依据', cfg.std);
            if (cfg.note) addSection('游戏化说明', cfg.note);

            const okBtn = el('button', 'btn primary detail-close', '知道了');
            okBtn.type = 'button';
            okBtn.addEventListener('click', () => this.closeDetail());
            body.appendChild(okBtn);
            panel.appendChild(body);

            this.detailSlot.innerHTML = '';
            this.detailSlot.appendChild(panel);
            this.detailEl.classList.add('show');
            this.detailEl.setAttribute('aria-hidden', 'false');
        }
        closeDetail() {
            this.detailEl.classList.remove('show');
            this.detailEl.setAttribute('aria-hidden', 'true');
            this.detailSlot.innerHTML = '';
        }

        /* ---------------- 赞赏 ---------------- */
        openReward() {
            this.closeSheet();
            this.closeDetail();
            this.rewardEl.classList.add('show');
            this.rewardEl.setAttribute('aria-hidden', 'false');
            this.btnRewardClose.focus();
        }
        closeReward() {
            if (!this.rewardEl.classList.contains('show')) return;
            this.rewardEl.classList.remove('show');
            this.rewardEl.setAttribute('aria-hidden', 'true');
            this.btnDonate.focus();
        }

        /* ---------------- 输入 ---------------- */
        bindInput() {
            document.addEventListener('keydown', ev => {
                if (ev.defaultPrevented || ev.ctrlKey || ev.metaKey || ev.altKey) return;

                const target = ev.target;
                const isFormControl = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

                if (ev.key === 'Escape') {
                    if (this.rewardEl.classList.contains('show')) this.closeReward();
                    else if (this.detailEl.classList.contains('show')) this.closeDetail();
                    else if (this.sheetEl.classList.contains('show')) this.closeSheet();
                    return;
                }
                if (isFormControl) return;

                const map = {
                    ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down',
                    a: 'left', d: 'right', w: 'up', s: 'down',
                    A: 'left', D: 'right', W: 'up', S: 'down'
                };
                const dir = map[ev.key];
                if (dir) {
                    ev.preventDefault();
                    this.move(dir);
                    return;
                }

                if (ev.key === ' ' || ev.code === 'Space' || ev.key === 'z' || ev.key === 'Z') {
                    if ((ev.key === ' ' || ev.code === 'Space') && target && (target.tagName === 'BUTTON' || target.tagName === 'A')) return;
                    ev.preventDefault();
                    this.undo();
                }
            }, { passive: false });

            this.detailEl.addEventListener('click', ev => {
                if (ev.target.hasAttribute('data-close-detail')) this.closeDetail();
            });

            const board = this.boardEl;
            let sx = null, sy = null;

            board.addEventListener('pointerdown', ev => {
                if (ev.pointerType === 'mouse' && ev.button !== 0) return;
                sx = ev.clientX;
                sy = ev.clientY;
            });

            board.addEventListener('pointerup', ev => {
                if (sx === null || sy === null) return;
                const dx = ev.clientX - sx;
                const dy = ev.clientY - sy;
                sx = sy = null;
                if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
                if (Math.abs(dx) > Math.abs(dy)) this.move(dx > 0 ? 'right' : 'left');
                else this.move(dy > 0 ? 'down' : 'up');
            });

            board.addEventListener('pointercancel', () => { sx = sy = null; });

            const onResize = () => {
                this.tilesEl.classList.add('no-anim');
                this.updateLayout();
                this.render();
                requestAnimationFrame(() => requestAnimationFrame(() => {
                    this.tilesEl.classList.remove('no-anim');
                }));
            };
            window.addEventListener('resize', onResize);
            window.addEventListener('orientationchange', onResize);
        }

        /* ---------------- 布局 ---------------- */
        updateLayout() {
            const w = this.boardEl.clientWidth;
            if (!w) return;
            const gap = w < 340 ? 6 : (w < 420 ? 8 : 10);
            this.gap = gap;
            this.cell = (w - gap * 2 - gap * 3) / 4;
            this.boardEl.style.padding = gap + 'px';
            this.gridEl.style.gap = gap + 'px';
            this.tilesEl.style.top = gap + 'px';
            this.tilesEl.style.left = gap + 'px';
            this.tilesEl.style.right = gap + 'px';
            this.tilesEl.style.bottom = gap + 'px';
            this.repaintAll();
        }

        pos(r, c) {
            return { top: r * (this.cell + this.gap), left: c * (this.cell + this.gap) };
        }

        /* ---------------- 存档/读档 ---------------- */
        snapshot() {
            return {
                grid: this.grid.map(row => row.map(t => t ? { level: t.level, id: t.id } : null)),
                score: this.score,
                cardLevel: this.cardLevel,
                tileSeq: this.tileSeq
            };
        }
        restore(s) {
            this.grid = s.grid.map(row => row.map(t => t ? { level: t.level, id: t.id, merged: false, isNew: false } : null));
            this.score = s.score;
            this.cardLevel = s.cardLevel;
            this.tileSeq = s.tileSeq;
            this.over = false;
            this.paused = false;
            this.ghosts = [];
            this.hideOverlay();
            this.tilesEl.classList.add('no-anim');
            this.render();
            this.updateHud();
            this.showCard(this.cardLevel, true);
            this.updateSky();
            requestAnimationFrame(() => requestAnimationFrame(() => {
                this.tilesEl.classList.remove('no-anim');
            }));
        }
        pushHistory() {
            this.history.push(this.snapshot());
            if (this.history.length > 10) this.history.shift();
        }
        undo() {
            if (!this.history.length) return;
            this.restore(this.history.pop());
        }

        /* ---------------- 新游戏 ---------------- */
        newGame() {
            this.grid = Array.from({ length: 4 }, () => [null, null, null, null]);
            this.score = 0;
            this.won = false;
            this.over = false;
            this.paused = false;
            this.ghosts = [];
            this.history = [];
            this.cardLevel = 0;
            this.skyIndex = -1;
            this.brokeRecord = false;

            this.tileEls.forEach(node => node.remove());
            this.tileEls.clear();
            this.tileSeq = 0;
            this.hideOverlay();

            this.spawn(true);
            this.spawn(true);

            this.render();
            this.updateHud();
            this.showCard(0, true);
            this.updateSky(true);
            this.refreshSheet();
        }

        /* ---------------- 生成 ---------------- */
        spawn(silent) {
            const empty = [];
            for (let r = 0; r < 4; r++) {
                for (let c = 0; c < 4; c++) {
                    if (!this.grid[r][c]) empty.push([r, c]);
                }
            }
            if (!empty.length) return null;
            const [r, c] = empty[Math.floor(Math.random() * empty.length)];
            const level = Math.random() < SPAWN_P_LOW ? 0 : 1;
            const tile = { level, id: ++this.tileSeq, merged: false, isNew: !silent };
            this.grid[r][c] = tile;
            return tile;
        }

        linePos(dir, i, j) {
            switch (dir) {
                case 'left':  return { r: i,     c: j };
                case 'right': return { r: i,     c: 3 - j };
                case 'up':    return { r: j,     c: i };
                default:      return { r: 3 - j, c: i };
            }
        }

        /* ---------------- 移动 + 合并 ---------------- */
        move(dir) {
            if (this.paused || this.over) return false;

            this.pushHistory();

            let moved = false;
            let gained = 0;
            const ghosts = [];
            let highestMerged = -1;

            for (let i = 0; i < 4; i++) {
                const line = [];
                for (let j = 0; j < 4; j++) {
                    const p = this.linePos(dir, i, j);
                    line.push(this.grid[p.r][p.c]);
                }
                const before = line.map(t => (t ? t.level : -1)).join(',');

                const compact = line.filter(Boolean);
                const out = [];
                for (let k = 0; k < compact.length; k++) {
                    const a = compact[k];
                    const b = compact[k + 1];
                    if (b && a.level === b.level && a.level < MAX_LEVEL) {
                        const lvl = a.level + 1;
                        out.push({ level: lvl, id: a.id, merged: true, isNew: false });
                        const gp = this.linePos(dir, i, out.length - 1);
                        ghosts.push({ id: b.id, r: gp.r, c: gp.c });
                        gained += (lvl + 1) * (lvl + 1);
                        if (lvl > highestMerged) highestMerged = lvl;
                        k++;
                    } else {
                        out.push({ level: a.level, id: a.id, merged: false, isNew: false });
                    }
                }
                while (out.length < 4) out.push(null);

                const after = out.map(t => (t ? t.level : -1)).join(',');
                if (before !== after) moved = true;
                for (let j = 0; j < 4; j++) {
                    const p = this.linePos(dir, i, j);
                    this.grid[p.r][p.c] = out[j];
                }
            }

            if (!moved) {
                this.history.pop();
                return false;
            }

            this.score += gained;
            this.ghosts = ghosts;
            this.spawn();
            this.render();
            this.updateHud();

            if (highestMerged > this.cardLevel) this.showCard(highestMerged);
            this.updateSky();
            this.checkState();

            return true;
        }

        /* ---------------- 渲染 ---------------- */
        render() {
            if (this.ghosts.length) {
                this.ghosts.forEach(g => {
                    const elRef = this.tileEls.get(g.id);
                    if (!elRef) return;
                    this.tileEls.delete(g.id);
                    const p = this.pos(g.r, g.c);
                    elRef.style.top = p.top + 'px';
                    elRef.style.left = p.left + 'px';
                    elRef.classList.add('ghost');
                    setTimeout(() => elRef.remove(), 200);
                });
                this.ghosts = [];
            }

            const alive = new Set();

            for (let r = 0; r < 4; r++) {
                for (let c = 0; c < 4; c++) {
                    const t = this.grid[r][c];
                    if (!t) continue;
                    alive.add(t.id);
                    const p = this.pos(r, c);

                    let elRef = this.tileEls.get(t.id);
                    if (!elRef) {
                        elRef = el('div', 'tile');
                        elRef.style.width = this.cell + 'px';
                        elRef.style.height = this.cell + 'px';
                        elRef.style.top = p.top + 'px';
                        elRef.style.left = p.left + 'px';
                        elRef.appendChild(el('span', 'emoji'));
                        elRef.appendChild(el('span', 'name'));
                        this.paint(elRef, t.level);
                        this.tilesEl.appendChild(elRef);
                        this.tileEls.set(t.id, elRef);
                        if (t.merged) this.restartAnim(elRef, 'pop');
                        else if (t.isNew) this.restartAnim(elRef, 'spawn');
                    } else {
                        elRef.style.width = this.cell + 'px';
                        elRef.style.height = this.cell + 'px';
                        elRef.style.top = p.top + 'px';
                        elRef.style.left = p.left + 'px';
                        if (Number(elRef.dataset.level) !== t.level) this.paint(elRef, t.level);
                        if (t.merged) this.restartAnim(elRef, 'pop');
                    }

                    t.merged = false;
                    t.isNew = false;
                }
            }

            Array.from(this.tileEls.entries()).forEach(([id, elRef]) => {
                if (!alive.has(id)) {
                    elRef.remove();
                    this.tileEls.delete(id);
                }
            });
        }

        paint(elRef, level) {
            const cfg = CHAIN[level];
            elRef.style.background = cfg.bg;
            elRef.style.color = cfg.fg;
            elRef.dataset.level = String(level);

            elRef.querySelector('.emoji').textContent = cfg.emoji;
            elRef.querySelector('.name').textContent = cfg.name;

            const len = Math.max(cfg.name.length, 1);
            const emojiSize = Math.max(12, this.cell * 0.36);
            const nameSize = Math.max(9, Math.min(this.cell * 0.2, (this.cell * 0.9) / len));
            elRef.querySelector('.emoji').style.fontSize = emojiSize + 'px';
            elRef.querySelector('.name').style.fontSize = nameSize + 'px';
        }

        repaintAll() {
            this.tileEls.forEach(elRef => {
                const lvl = Number(elRef.dataset.level);
                if (!Number.isNaN(lvl)) this.paint(elRef, lvl);
            });
        }

        restartAnim(elRef, cls) {
            elRef.classList.remove('pop', 'spawn');
            void elRef.offsetWidth;
            elRef.classList.add(cls);
        }

        /* ---------------- 状态 ---------------- */
        boardMax() {
            let m = 0;
            for (let r = 0; r < 4; r++) {
                for (let c = 0; c < 4; c++) {
                    const t = this.grid[r][c];
                    if (t && t.level > m) m = t.level;
                }
            }
            return m;
        }

        canMove() {
            for (let r = 0; r < 4; r++) {
                for (let c = 0; c < 4; c++) {
                    const t = this.grid[r][c];
                    if (!t) return true;
                    if (t.level === MAX_LEVEL) continue;
                    if (c < 3) {
                        const rt = this.grid[r][c + 1];
                        if (rt && rt.level === t.level) return true;
                    }
                    if (r < 3) {
                        const bt = this.grid[r + 1][c];
                        if (bt && bt.level === t.level) return true;
                    }
                }
            }
            return false;
        }

        checkState() {
            const mx = this.boardMax();

            if (!this.won && mx >= MAX_LEVEL) {
                this.won = true;
                this.paused = true;
                this.showOverlay(
                    '🏆 抵达超强台风！',
                    '你走完了 ' + CHAIN.length + ' 级天气链，本局得分 ' + this.score + ' 分 · 最高分 ' + this.bestScore + ' 分。',
                    [
                        { text: '继续观察', primary: true, action: () => { this.hideOverlay(); this.paused = false; } },
                        { text: '新游戏', action: () => this.newGame() }
                    ]
                );
                return;
            }

            if (!this.canMove()) {
                this.over = true;
                this.paused = true;
                const buttons = [];
                if (this.history.length) {
                    buttons.push({ text: '撤销一步', action: () => this.undo() });
                }
                buttons.push({ text: '再来一局', primary: true, action: () => this.newGame() });
                this.showOverlay(
                    '🌤️ 天气稳定了',
                    '本局最强天气：' + CHAIN[mx].name + ' · 得分 ' + this.score + ' · 最高分 ' + this.bestScore,
                    buttons
                );
            }
        }

        /* ---------------- HUD ---------------- */
        updateHud() {
            this.scoreEl.textContent = this.score;

            const mx = this.boardMax();
            if (mx > this.bestLevel) {
                this.bestLevel = mx;
                this._save(KEY_BEST, mx);
                this.refreshSheet();
            }

            if (this.score > this.bestScore) {
                this.bestScore = this.score;
                this._save(KEY_SCORE, this.bestScore);
                this.bestScoreEl.textContent = this.bestScore;
                this.scoreBoxEl.classList.remove('record');
                void this.scoreBoxEl.offsetWidth;
                this.scoreBoxEl.classList.add('record');
                if (!this.brokeRecord) {
                    this.brokeRecord = true;
                    this.showToast('🎉 新纪录！最高分 ' + this.bestScore);
                }
            }

            this.updateUndoBtn();
        }

        updateUndoBtn() {
            this.btnUndo.disabled = this.history.length === 0;
        }

        showToast(msg) {
            if (!this.toastEl) return;
            this.toastEl.textContent = msg;
            this.toastEl.classList.add('show');
            clearTimeout(this._toastTimer);
            this._toastTimer = setTimeout(() => this.toastEl.classList.remove('show'), 1800);
        }

        /* ---------------- 科普卡 ---------------- */
        showCard(level, silent) {
            if (level > this.cardLevel) this.cardLevel = level;
            const cfg = CHAIN[level];
            this.cardEmoji.textContent = cfg.emoji;
            this.cardTitle.textContent = cfg.name;
            this.cardTier.textContent = '第 ' + (level + 1) + ' 级 / 共 ' + CHAIN.length + ' 级';
            this.cardText.textContent = cfg.desc;
            if (!silent) {
                this.cardEl.classList.remove('bump');
                void this.cardEl.offsetWidth;
                this.cardEl.classList.add('bump');
            }
        }

        /* ---------------- 天色 ---------------- */
        mixColor(a, b, t) {
            const p = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
            const A = p(a), B = p(b);
            const v = (i) => Math.round(A[i] + (B[i] - A[i]) * t);
            return 'rgb(' + v(0) + ',' + v(1) + ',' + v(2) + ')';
        }

        relativeLuminance(rgb) {
            const parts = (rgb.match(/\d+/g) || ['0', '0', '0']).slice(0, 3).map(v => {
                const c = Number(v) / 255;
                return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
            });
            return 0.2126 * parts[0] + 0.7152 * parts[1] + 0.0722 * parts[2];
        }

        skyFor(level) {
            const n = SKY.length - 1;
            const x = (MAX_LEVEL ? level / MAX_LEVEL : 0) * n;
            const i = Math.min(n - 1, Math.floor(x));
            const f = x - i;
            const ink = this.mixColor(SKY[i].ink, SKY[i + 1].ink, f);
            return {
                bg: 'linear-gradient(180deg,' + this.mixColor(SKY[i].top, SKY[i + 1].top, f) + ' 0%,' +
                    this.mixColor(SKY[i].bot, SKY[i + 1].bot, f) + ' 100%)',
                ink: ink,
                // 天色越暗，文字墨色越亮；卡片配色必须与墨色同向，否则深字压深底会发糊
                dark: this.relativeLuminance(ink) > 0.5
            };
        }

        updateSky(force) {
            const level = this.boardMax();
            if (level === this.skyIndex && !force) return;
            this.skyIndex = level;
            const sky = this.skyFor(level);

            const layer = el('div', 'sky-layer');
            layer.style.background = sky.bg;
            this.skyEl.appendChild(layer);
            this.skyLayer = layer;
            void layer.offsetWidth;
            layer.classList.add('on');

            setTimeout(() => {
                Array.from(this.skyEl.children).forEach(child => {
                    if (child !== this.skyLayer) child.remove();
                });
            }, 900);

            document.body.style.setProperty('--ink', sky.ink);
            const theme = sky.dark
                ? {
                    soft: 'rgba(238,246,251,.72)',
                    cardBg: 'rgba(16,26,36,.55)',
                    cardBorder: 'rgba(255,255,255,.18)',
                    boardBg: 'rgba(8,16,24,.45)'
                }
                : {
                    soft: '#4c6070',
                    cardBg: 'rgba(255,255,255,.82)',
                    cardBorder: 'rgba(255,255,255,.75)',
                    boardBg: 'rgba(22,40,58,.3)'
                };
            document.body.style.setProperty('--ink-soft', theme.soft);
            document.body.style.setProperty('--card-bg', theme.cardBg);
            document.body.style.setProperty('--card-border', theme.cardBorder);
            document.body.style.setProperty('--board-bg', theme.boardBg);
            document.body.classList.toggle('sky-dark', sky.dark);
        }

        /* ---------------- 遮罩 ---------------- */
        showOverlay(title, text, buttons) {
            this.ovTitle.textContent = title;
            this.ovText.textContent = text;
            this.ovRow.innerHTML = '';
            buttons.forEach(b => {
                const btn = el('button', 'btn' + (b.primary ? ' primary' : ''), b.text);
                btn.type = 'button';
                btn.addEventListener('click', b.action);
                this.ovRow.appendChild(btn);
            });
            this.overlayEl.classList.add('show');
        }

        hideOverlay() {
            this.overlayEl.classList.remove('show');
        }
    }

    /* ---------------- 启动（DOM 就绪后） ---------------- */
    function boot() {
        window.__weatherGame = new WeatherGame();
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
