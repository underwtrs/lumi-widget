/*! Lumi 1.1.0 — пиксельный маскот для любого сайта · https://github.com/underwtrs/lumi-widget */
/* Файл собран из src/ командой `python build.py` — правьте исходники, а не его. */
(function () {
if (window.Lumi && window.Lumi.version) return;   // подключили дважды — второй раз ничего не делаем
const LUMI = { version: "1.1.0" };
LUMI.css = "/* Стили виджета Люми. Живут внутри Shadow DOM: стили сайта сюда не попадают, а эти — не вылезают наружу. */\n:host { all: initial; }\n.lumi-layer, .lumi-layer * { box-sizing: border-box; }\n.lumi-layer {\n    /* закреплён по окну и обрезает края: падение на дно не создаёт прокрутку */\n    position: fixed;\n    inset: 0;\n    overflow: hidden;\n    pointer-events: none;\n    font-family: system-ui, sans-serif;\n}\n.lumi-layer button { margin: 0; font: inherit; line-height: normal; text-transform: none; letter-spacing: normal; min-width: 0; min-height: 0; }\n.lumi-sprite {\n    position: absolute;\n    left: 0;\n    top: 0;\n    image-rendering: pixelated;\n    image-rendering: crisp-edges;\n    pointer-events: none;\n    transform-origin: 50% 50%;\n    filter: drop-shadow(0 2px 0 rgba(0, 0, 0, 0.35));\n}\n.lumi-hit {\n    position: absolute;\n    left: 0;\n    top: 0;\n    pointer-events: auto;\n    cursor: grab;\n    touch-action: none;\n    user-select: none;\n    -webkit-user-select: none;\n}\n/* кнопки в правом нижнем углу: звук · внешний вид · портал.\n   Пиксельная рамка: тёмный контур со «ступенчатыми» углами (через box-shadow),\n   светлый блик сверху-слева и тень снизу-справа, как у кнопок в старых играх. */\n.lumi-pxbtn {\n    position: absolute;\n    bottom: 15px;\n    width: 40px;\n    height: 40px;\n    padding: 0;\n    border: none;\n    border-radius: 0;\n    background: #2a2547;\n    box-shadow:\n        0 -3px 0 0 #1a1433, 0 3px 0 0 #1a1433, -3px 0 0 0 #1a1433, 3px 0 0 0 #1a1433,\n        inset 3px 3px 0 0 rgba(255, 255, 255, 0.16), inset -3px -3px 0 0 rgba(0, 0, 0, 0.35);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    cursor: pointer;\n    pointer-events: auto;\n    opacity: 0.8;\n    transition: opacity 0.15s;\n}\n.lumi-pxbtn:hover { opacity: 1; background: #352e5c; }\n/* нажатие: «вдавливается» на 3 пикселя, блик и тень меняются местами */\n.lumi-pxbtn:active {\n    transform: translateY(3px);\n    box-shadow:\n        0 -3px 0 0 #1a1433, 0 3px 0 0 #1a1433, -3px 0 0 0 #1a1433, 3px 0 0 0 #1a1433,\n        inset 3px 3px 0 0 rgba(0, 0, 0, 0.35), inset -3px -3px 0 0 rgba(255, 255, 255, 0.1);\n}\n.lumi-icon { image-rendering: pixelated; image-rendering: crisp-edges; display: block; }\n.lumi-mute { right: 111px; }\n.lumi-style-btn { right: 63px; }\n.lumi-portal-btn { right: 15px; background: #2b1745; }\n.lumi-portal-btn:hover { background: #3a1f5c; }\n/* маскот выключен: кнопка портала заметнее и мигает пиксельной подсветкой */\n.lumi-portal-btn:not(.active) { opacity: 1; animation: lumi-portal-blink 1.6s steps(2, end) infinite; }\n@keyframes lumi-portal-blink {\n    0%, 100% { background: #2b1745; }\n    50% { background: #4a2378; }\n}\n\n/* большой пиксельный портал на краю (рисуется на холсте) */\n.lumi-portal {\n    position: absolute;\n    pointer-events: none;\n    image-rendering: pixelated;\n    image-rendering: crisp-edges;\n    filter: drop-shadow(0 0 6px rgba(214, 92, 255, 0.55));\n}\n\n/* меню внешнего вида */\n.lumi-panel {\n    position: absolute;\n    right: 12px;\n    bottom: 68px;\n    width: 270px;\n    max-height: calc(100vh - 80px);\n    overflow-y: auto;\n    padding: 12px;\n    border-radius: 14px;\n    border: 1px solid rgba(255, 255, 255, 0.16);\n    background: rgba(14, 18, 30, 0.92);\n    backdrop-filter: blur(8px);\n    -webkit-backdrop-filter: blur(8px);\n    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);\n    color: #e6eef8;\n    font: 13px/1.3 system-ui, sans-serif;\n    text-align: left;\n    pointer-events: auto;\n    z-index: 7;\n}\n.lumi-panel[hidden] { display: none; }\n.lumi-panel-head {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    margin-bottom: 8px;\n    font-size: 14px;\n}\n.lumi-panel-x {\n    background: none;\n    border: none;\n    color: #94a3b8;\n    font-size: 14px;\n    cursor: pointer;\n    padding: 2px 6px;\n    border-radius: 6px;\n}\n.lumi-panel-x:hover { color: #fff; background: rgba(255, 255, 255, 0.08); }\n.lumi-panel-sec { margin-bottom: 10px; }\n.lumi-panel-title {\n    font-size: 11px;\n    text-transform: uppercase;\n    letter-spacing: 0.06em;\n    color: #94a3b8;\n    margin-bottom: 6px;\n}\n.lumi-panel-row { display: flex; flex-wrap: wrap; gap: 6px; }\n.lumi-opt {\n    padding: 5px 9px;\n    border-radius: 8px;\n    border: 1px solid rgba(255, 255, 255, 0.14);\n    background: rgba(255, 255, 255, 0.05);\n    color: #e6eef8;\n    font: inherit;\n    cursor: pointer;\n    transition: background 0.15s, border-color 0.15s, transform 0.1s;\n}\n.lumi-opt:hover { background: rgba(255, 255, 255, 0.1); }\n.lumi-opt:active { transform: scale(0.94); }\n.lumi-opt.active { border-color: #60a5fa; background: rgba(96, 165, 250, 0.18); }\n.lumi-opt.swatch {\n    width: 26px;\n    height: 26px;\n    padding: 0;\n    border-radius: 50%;\n    border: 2px solid rgba(255, 255, 255, 0.2);\n}\n.lumi-opt.swatch.active { border-color: #fff; box-shadow: 0 0 0 2px #60a5fa; }\n.lumi-reset { width: 100%; margin-top: 2px; color: #94a3b8; }\n/* «События»: частота кражи и покраски */\n.lumi-rate { margin-bottom: 8px; }\n.lumi-rate-top { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; color: #e6eef8; margin-bottom: 2px; }\n.lumi-rate-val { color: #93c5fd; white-space: nowrap; }\n.lumi-rate-row { display: flex; align-items: center; gap: 8px; }\n.lumi-rate-row input[type=\"range\"] { flex: 1; min-width: 0; accent-color: #60a5fa; cursor: pointer; }\n.lumi-rate-now { padding: 2px 8px; font-size: 11px; }\n\n/* краска поверх страницы (кликам не мешает) */\n.lumi-paint {\n    position: absolute;\n    left: 0;\n    top: 0;\n    pointer-events: none;\n    opacity: 0.93;\n    transition: opacity 0.7s ease;\n}\n/* ведро с краской */\n.lumi-bucket {\n    position: absolute;\n    pointer-events: none;\n    filter: drop-shadow(0 2px 0 rgba(0, 0, 0, 0.35));\n    animation: lumi-prop-in 0.35s cubic-bezier(.3, 1.6, .5, 1);\n    transform-origin: 50% 100%;\n}\n.lumi-bucket.gone { animation: lumi-sponge-poof 0.45s ease-in forwards; }\n@keyframes lumi-prop-in {\n    from { transform: scale(0.2, 1.4); opacity: 0; }\n    to { transform: none; opacity: 1; }\n}\n.lumi-fx.drop { color: #ff7ab8; font-size: 10px; animation: lumi-dust 0.5s ease-out forwards; }\n/* губка: лежит рядом с ведром, её можно взять и стереть краску */\n.lumi-sponge {\n    position: absolute;\n    pointer-events: auto;\n    cursor: grab;\n    touch-action: none;\n    user-select: none;\n    -webkit-user-select: none;\n    filter: drop-shadow(0 2px 0 rgba(0, 0, 0, 0.35));\n    animation: lumi-sponge-wiggle 1.4s steps(2, end) infinite;\n    z-index: 2;\n}\n.lumi-sponge.held { cursor: none; animation: none; transform: rotate(-8deg) scale(1.08); }\n.lumi-sponge.gone { animation: lumi-sponge-poof 0.45s ease-in forwards; pointer-events: none; }\n@keyframes lumi-sponge-wiggle {\n    0%, 70%, 100% { transform: rotate(0deg); }\n    80% { transform: rotate(-7deg); }\n    90% { transform: rotate(7deg); }\n}\n@keyframes lumi-sponge-poof {\n    to { opacity: 0; transform: scale(1.6) rotate(20deg); }\n}\n.lumi-fx.soap { color: #d6f1ff; font-size: 14px; text-shadow: 0 0 2px #5aa9d6; }\n/* украденное слово в руках */\n.lumi-loot {\n    position: absolute;\n    left: 0;\n    top: 0;\n    z-index: 6;\n    white-space: nowrap;\n    line-height: 1.1;\n    pointer-events: none;\n    text-shadow: 0 2px 0 rgba(0, 0, 0, 0.45);\n    transition: font-size 0.25s;\n}\n.lumi-bubble {\n    position: absolute;\n    left: 0;\n    top: 0;\n    max-width: 220px;\n    padding: 4px 8px;\n    background: #fff4e0;\n    color: #1b1530;\n    border: 2px solid #1b1530;\n    box-shadow: 2px 2px 0 #1b1530;\n    font: 700 12px/1.3 monospace;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    opacity: 0;\n    transition: opacity 0.2s;\n}\n.lumi-bubble.show { opacity: 1; }\n.lumi-fx {\n    position: absolute;\n    font: 700 16px monospace;\n    color: #c4b5fd;\n    text-shadow: 1px 1px 0 #1b1530;\n    animation: lumi-float 1.4s ease-out forwards;\n}\n.lumi-fx.heart { color: #ff6b8b; }\n.lumi-fx.star { color: #ffd23f; }\n.lumi-fx.zzz { color: #93c5fd; font-size: 13px; }\n@keyframes lumi-float {\n    from { opacity: 1; transform: translate(0, 0) scale(0.8); }\n    to { opacity: 0; transform: translate(12px, -38px) scale(1.2); }\n}\n.lumi-fx.dust { color: rgba(220, 230, 255, 0.7); font-size: 10px; animation: lumi-dust 0.6s ease-out forwards; }\n.lumi-fx.dust.left { --dx: -14px; }\n.lumi-fx.dust.right { --dx: 14px; }\n.lumi-fx.idea { font-size: 18px; }\n@keyframes lumi-dust {\n    from { opacity: 0.9; transform: translate(0, 0) scale(1); }\n    to { opacity: 0; transform: translate(var(--dx, -10px), -6px) scale(1.8); }\n}\n@media (prefers-reduced-motion: reduce) {\n    .lumi-portal-btn:not(.active) { animation: none; }\n}\n";

// ===== src/config.js =====
// ===================== НАСТРОЙКИ =====================
// Задаются тремя способами (каждый следующий важнее):
//   1) window.LumiConfig = { ... } — до подключения скрипта;
//   2) data-атрибуты на самом теге <script src=".../lumi.js" data-lang="ru">;
//   3) Lumi.start({ ... }) — если стоит data-autostart="false".
// Все параметры и примеры — в README.md.
const LUMI_DEFAULTS = {
    platforms: [],          // CSS-селекторы элементов, по верхнему краю которых она гуляет (по порядку)
    floor: true,            // гулять ещё и по нижнему краю окна (если платформ нет — всегда)
    lang: 'en',             // язык реплик и меню, пока посетитель не выбрал свой: en / de / uk / ru
    look: {},               // внешний вид по умолчанию: { who, hair, style, outfit, color }
    steal: 1,               // сколько раз в минуту крадёт слово со страницы (0 — никогда)
    paint: 0.2,             // сколько раз в минуту закрашивает экран валиком (0 — никогда)
    stealFrom: 'body',      // откуда можно красть слова
    stealIgnore: '',        // откуда нельзя (селектор), плюс всё с атрибутом data-lumi-ignore
    fleeSeconds: 45,        // сколько секунд убегает с добычей, прежде чем вернёт её сама
    sound: true,            // звуки (всё синтезируется, файлов нет)
    volume: 0.5,            // общая громкость, 0…1
    music: true,            // музыка во время кражи и погони
    musicVolume: 0.35,      // громкость музыки относительно эффектов, 0…1
    customize: true,        // кнопка меню внешнего вида
    toggle: true,           // кнопка-портал: включить / выключить маскота
    enabled: true,          // включена ли при первом визите (дальше запоминается выбор посетителя)
    zIndex: 2147483000,     // слой поверх всего сайта
    storagePrefix: 'lumi:', // префикс ключей в localStorage
    autostart: true         // false — ждать вызова Lumi.start()
};
// =====================================================

// тег <script>, которым подключили виджет (запоминаем сразу, позже document.currentScript уже пуст)
const LUMI_SCRIPT = document.currentScript;

LUMI.readConfig = function (extra) {
    const cfg = { ...LUMI_DEFAULTS, ...(window.LumiConfig || {}) };
    const ds = LUMI_SCRIPT ? LUMI_SCRIPT.dataset : {};
    const bool = v => !/^(false|0|no|off)$/i.test(String(v).trim());
    const parse = {
        platforms: v => v.split('|').map(s => s.trim()).filter(Boolean),
        look: v => { try { return JSON.parse(v); } catch (_) { return {}; } },
        floor: bool, sound: bool, music: bool, customize: bool, toggle: bool, enabled: bool, autostart: bool,
        steal: Number, paint: Number, fleeSeconds: Number, volume: Number, musicVolume: Number, zIndex: Number
    };
    for (const k in LUMI_DEFAULTS) {
        if (ds[k] == null) continue;
        cfg[k] = parse[k] ? parse[k](ds[k]) : ds[k];
    }
    Object.assign(cfg, extra || {});
    if (typeof cfg.platforms === 'string') cfg.platforms = [cfg.platforms];
    if (!Array.isArray(cfg.platforms)) cfg.platforms = [];
    if (!cfg.platforms.length) cfg.floor = true;               // без платформ ей негде стоять
    for (const k of ['steal', 'paint', 'volume', 'musicVolume', 'fleeSeconds']) {
        if (!(Number(cfg[k]) >= 0)) cfg[k] = LUMI_DEFAULTS[k];
        cfg[k] = Number(cfg[k]);
    }
    return cfg;
};
LUMI.cfg = LUMI.readConfig();

// localStorage может быть недоступен (приватный режим, iframe с песочницей) — тогда просто не запоминаем
LUMI.store = {
    get(k) { try { return localStorage.getItem(LUMI.cfg.storagePrefix + k); } catch (_) { return null; } },
    set(k, v) { try { localStorage.setItem(LUMI.cfg.storagePrefix + k, v); } catch (_) { } }
};

// ===== src/audio.js =====
// Звуки Люми: всё синтезируется на лету через Web Audio (никаких аудиофайлов).
// Голосок-лепет, 8-битные эффекты и две собственные мелодии: «подкрадывание» и «погоня».
// Громкость и вкл/выкл звука — в настройках виджета (src/config.js: sound, volume, music, musicVolume).
(function () {
    // Читаем настройки в момент вызова: Lumi.start({...}) может поменять их уже после загрузки.
    const setting = (name, def) => {
        const c = LUMI.cfg;
        switch (name) {
            case 'MASCOT_SOUND_ON': return c.sound;
            case 'MASCOT_VOLUME': return c.volume;
            case 'MASCOT_MUSIC': return c.music;
            case 'MASCOT_MUSIC_VOLUME': return c.musicVolume;
        }
        return def;
    };

    let ac = null, master = null, sfxBus = null, musicBus = null, noiseBuf = null;
    let muted = LUMI.store.get('muted') === '1';

    // Браузер разрешает звук только после действия пользователя — включаемся на первый клик/клавишу.
    function unlock() {
        if (!setting('MASCOT_SOUND_ON', true)) return;
        if (!ac) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return;
            ac = new AC();
            master = ac.createGain();
            master.gain.value = muted ? 0 : setting('MASCOT_VOLUME', 0.5);
            master.connect(ac.destination);
            sfxBus = ac.createGain(); sfxBus.gain.value = 1; sfxBus.connect(master);
            musicBus = ac.createGain(); musicBus.gain.value = setting('MASCOT_MUSIC_VOLUME', 0.35); musicBus.connect(master);
            noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
            const d = noiseBuf.getChannelData(0);
            for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        }
        if (ac.state === 'suspended') ac.resume();
    }
    ['pointerdown', 'keydown', 'touchstart'].forEach(ev => window.addEventListener(ev, unlock, { capture: true, passive: true }));

    const live = () => ac && ac.state === 'running' && !muted && setting('MASCOT_SOUND_ON', true);
    const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

    // один «звучок»: осциллятор с огибающей и (опционально) скольжением частоты
    function tone(o) {
        if (!live()) return;
        const t0 = ac.currentTime + (o.t || 0), d = o.d || 0.12;
        const osc = ac.createOscillator(), g = ac.createGain();
        osc.type = o.type || 'square';
        osc.frequency.setValueAtTime(o.f, t0);
        if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t0 + d);
        if (o.vib) {
            const lfo = ac.createOscillator(), lg = ac.createGain();
            lfo.frequency.value = o.vib; lg.gain.value = o.f * 0.03;
            lfo.connect(lg); lg.connect(osc.frequency);
            lfo.start(t0); lfo.stop(t0 + d + 0.05);
        }
        const v = o.v || 0.15;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(v, t0 + Math.min(0.015, d / 3));
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        osc.connect(g); g.connect(o.bus || sfxBus);
        osc.start(t0); osc.stop(t0 + d + 0.03);
    }

    // шум через фильтр: удары, шорох, свист воздуха
    function noise(o) {
        if (!live()) return;
        const t0 = ac.currentTime + (o.t || 0), d = o.d || 0.15;
        const src = ac.createBufferSource(); src.buffer = noiseBuf;
        const f = ac.createBiquadFilter();
        f.type = o.filter || 'bandpass';
        f.frequency.setValueAtTime(o.f || 1200, t0);
        if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t0 + d);
        f.Q.value = o.q || 1;
        const g = ac.createGain(), v = o.v || 0.2;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(v, t0 + Math.min(0.02, d / 3));
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        src.connect(f); f.connect(g); g.connect(o.bus || sfxBus);
        src.start(t0, Math.random() * 0.5); src.stop(t0 + d + 0.03);
    }

    // ---------- голосок: лепет по слогам, интонация по настроению ----------
    const SAD = /😢|😭|Hnf|Hiks|Aua|Autsch|Gemein|Oh nein|Uuugh|Plumps|Mir dreht|Puh|Hmpf|🙄|Na gut|Fast|Nicht schlimm/i;
    const SCARED = /Kya|Eek|Waa|Hilfe|Nein|Au!|Ai!|Uwa|Hey!|Lass|Wiii|fliiiege|Bonk|Kopfüber|Rock/i;
    function moodOf(text) {
        if (SCARED.test(text)) return 'scared';
        if (SAD.test(text)) return 'sad';
        if (/Hihi|Hehe|Kicher|hihi/.test(text)) return 'giggle';
        return 'happy';
    }
    // Голос как в Undertale: каждая буква реплики — короткий чистый «блип», а у каждой героини своя
    // высота, тембр и манера речи. Только мягкие синусы (без «пилы» и резонансных фильтров), поэтому
    // голос не жужжит и не звучит как робот. Немного «живости» дают подскок высоты в начале блипа
    // и лёгкий сдвиг высоты по гласной (и — чуть выше, у — чуть ниже).
    //   base    — высота голоса (MIDI): 76 ≈ 659 Гц у Люми (звонкая девочка), 69 = 440 Гц у Лии (мягкий женский)
    //   spread  — насколько прыгает интонация между буквами (полутоны)
    //   chirp   — подскок в начале блипа (полутоны снизу): у Люми милое «пи↗», у Лии почти ровно
    //   glide   — куда уходит высота к концу блипа
    //   dur/step — длина блипа и шаг между ними: Люми тараторит, Лия говорит спокойнее
    //   sustain — какая часть блипа звучит ровно, прежде чем затухнуть (у Лии тягучее, у Люми отрывисто)
    //   harm    — тембр: [кратность частоты, форма волны, громкость]; 0.5 — тёплый «низ» у Лии
    //   lp      — срез верхов (Гц): у Лии ниже — голос мягче и теплее
    //   vib     — вибрато (Гц)
    const VOICES = {
        kid: {
            base: 76, spread: 1.1, chirp: 3, glide: 0.8, dur: 0.048, step: 0.05, sustain: 0.3,
            harm: [[1, 'sine', 1], [1, 'triangle', 0.3], [2, 'sine', 0.14]], lp: 5000, vib: 0, max: 12, sing: 3
        },
        adult: {
            base: 69, spread: 0.8, chirp: 1, glide: -0.6, dur: 0.072, step: 0.066, sustain: 0.55,
            harm: [[1, 'sine', 1], [1, 'triangle', 0.15], [2, 'sine', 0.06], [0.5, 'sine', 0.14]], lp: 2800, vib: 5, max: 10, sing: -4
        }
    };
    let voiceId = 'kid';
    // гласная чуть меняет высоту и яркость блипа — так «бормотание» звучит как речь, а не как ровный бип
    const VOWELS = {
        i: [1.5, 1.4], y: [1, 1.3], 'ü': [1, 1.2], e: [0.7, 1.2], 'ä': [0.3, 1.1],
        a: [0, 1], 'ö': [0, 0.9], o: [-0.6, 0.7], u: [-1.1, 0.6]
    };
    const vowelAt = (s, i) => {
        for (let k = i; k < s.length; k++) if (VOWELS[s[k]]) return VOWELS[s[k]];
        for (let k = i - 1; k >= 0; k--) if (VOWELS[s[k]]) return VOWELS[s[k]];
        return VOWELS.a;
    };

    // один блип: o = { t, f, f2, d, v, P, bright?, chirp?, sustain?, vib? }
    function blip(ctx, dest, o) {
        const P = o.P, t0 = ctx.currentTime + (o.t || 0), d = o.d;
        const sus = o.sustain != null ? o.sustain : P.sustain;
        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0001, t0);
        env.gain.exponentialRampToValueAtTime(o.v, t0 + 0.005);
        env.gain.setValueAtTime(o.v, t0 + Math.max(0.006, d * sus));
        env.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass'; lp.frequency.value = P.lp; lp.Q.value = 0.3;
        env.connect(lp); lp.connect(dest);
        const chirp = o.chirp != null ? o.chirp : P.chirp;
        const f0 = o.f * Math.pow(2, -chirp / 12), f2 = o.f2 || o.f;
        const vib = o.vib || P.vib;
        let lfo = null;
        if (vib) { lfo = ctx.createOscillator(); lfo.frequency.value = vib; lfo.start(t0); lfo.stop(t0 + d + 0.05); }
        P.harm.forEach(([k, type, g]) => {
            const osc = ctx.createOscillator(), og = ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(f0 * k, t0);
            osc.frequency.exponentialRampToValueAtTime(o.f * k, t0 + Math.min(0.025, d * 0.35));   // подскок
            osc.frequency.exponentialRampToValueAtTime(f2 * k, t0 + d);
            if (lfo) { const lg = ctx.createGain(); lg.gain.value = o.f * k * 0.018; lfo.connect(lg); lg.connect(osc.frequency); }
            og.gain.value = g * (k > 1 ? (o.bright != null ? o.bright : 1) : 1);
            osc.connect(og); og.connect(env);
            osc.start(t0); osc.stop(t0 + d + 0.03);
        });
    }

    // реплика целиком: по блипу на букву (не больше P.max), интонация — от букв и настроения
    function speak(ctx, dest, nb, text, mood, id) {
        const P = VOICES[id] || VOICES.kid;
        const letters = text.toLowerCase().replace(/[^\p{L}]/gu, '');
        if (!letters) return 0;
        const n = Math.max(2, Math.min(P.max, letters.length));
        const stride = letters.length / n;
        const base = P.base + { happy: 0, sad: -2, scared: 3, giggle: 2 }[mood];
        const ask = /\?\s*\S*$/.test(text), excl = /!\s*\S*$/.test(text);
        const step = P.step * (mood === 'scared' ? 0.85 : mood === 'sad' ? 1.3 : 1);
        for (let i = 0; i < n; i++) {
            const k = Math.floor(i * stride), ch = letters[k];
            const isVowel = !!VOWELS[ch], [vp, br] = vowelAt(letters, k);
            let m = base + vp + ((letters.charCodeAt(k) % 5) - 2) * P.spread * 0.5;   // своя мелодия у каждого слова
            if (mood === 'sad') m -= i * 0.5;                                        // грустно — вниз
            if (mood === 'giggle') m += (i % 2) * 2;
            if (mood === 'scared') m += (i % 2) * 1.5;
            const last = i === n - 1;
            if (last && ask) m += 4;                                                  // вопрос — вверх в конце
            if (last && excl) m += 1.5;
            const glide = mood === 'sad' ? -1.2 : (last && ask ? 2.5 : P.glide);
            blip(ctx, dest, {
                t: i * step, f: mtof(m), f2: mtof(m + glide),
                d: P.dur * (isVowel ? 1 : 0.8) * (last ? 1.4 : 1),
                v: isVowel ? 0.1 : 0.075, bright: br, P,
                vib: mood === 'sad' ? 6 : 0
            });
        }
        return n * step;
    }

    let lastVoice = 0;
    function voice(text, mood) {
        if (!live() || !text) return;
        if (ac.currentTime - lastVoice < 0.15) return;
        lastVoice = ac.currentTime;
        speak(ac, sfxBus, noiseBuf, text, mood || moodOf(text), voiceId);
    }
    function setVoice(id) { if (VOICES[id]) voiceId = id; }

    // Для проверки из консоли: насколько громко звучит реплика (RMS и пик), без воспроизведения.
    // await MascotAudio.measureVoice('Hallo!', 'adult')
    async function measureVoice(text, id, mood) {
        const sr = 44100, ctx = new OfflineAudioContext(1, sr * 2, sr);
        const nb = ctx.createBuffer(1, sr, sr), nd = nb.getChannelData(0);
        for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
        speak(ctx, ctx.destination, nb, text, mood || moodOf(text), id || voiceId);
        const buf = await ctx.startRendering(), d = buf.getChannelData(0);
        let s = 0, pk = 0, n = 0;
        for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > 1e-4) { s += d[i] * d[i]; n++; } pk = Math.max(pk, a); }
        return { rms: +Math.sqrt(s / Math.max(1, n)).toFixed(4), peak: +pk.toFixed(4) };
    }

    // ---------- эффекты ----------
    const S = {
        jump() { tone({ f: 330, f2: 760, d: 0.13, type: 'square', v: 0.07 }); },
        hop() { tone({ f: 420, f2: 900, d: 0.1, type: 'square', v: 0.05 }); },
        thump() { noise({ f: 180, filter: 'lowpass', d: 0.09, v: 0.25 }); tone({ f: 140, f2: 60, d: 0.09, type: 'sine', v: 0.2 }); },
        step() { tone({ f: 1500 + Math.random() * 300, d: 0.025, type: 'triangle', v: 0.03 }); },
        pop() { tone({ f: 520, f2: 1100, d: 0.07, type: 'sine', v: 0.18 }); },
        bonk() {
            noise({ f: 900, q: 0.7, d: 0.12, v: 0.35 });
            tone({ f: 260, f2: 70, d: 0.18, type: 'square', v: 0.13 });
            tone({ f: 1320, f2: 1180, d: 0.2, type: 'triangle', v: 0.05, t: 0.02 });
        },
        boing() { tone({ f: 170, f2: 520, d: 0.26, type: 'sine', v: 0.22, vib: 18 }); },
        whoosh(strength) {
            const s = Math.max(0.3, Math.min(1, strength || 1));
            noise({ f: 350, f2: 2600, q: 1.3, d: 0.35 + s * 0.2, v: 0.12 + s * 0.12 });
        },
        swish() { noise({ f: 700, f2: 1800, q: 2, d: 0.18, v: 0.07 }); },
        slide() { tone({ f: 1400, f2: 160, d: 0.65, type: 'sine', v: 0.14, vib: 9 }); },
        twinkle() { const m = 88 + Math.floor(Math.random() * 6) * 2; tone({ f: mtof(m), d: 0.18, type: 'triangle', v: 0.05 }); },
        steal() { [84, 88, 91, 96].forEach((m, i) => tone({ f: mtof(m), t: i * 0.055, d: 0.12, type: 'square', v: 0.06 })); },
        jingle() { [76, 79, 84, 88].forEach((m, i) => tone({ f: mtof(m), t: i * 0.08, d: i === 3 ? 0.3 : 0.1, type: 'square', v: 0.06 })); },
        fanfare() {
            [[72, 0, 0.1], [72, 0.12, 0.08], [72, 0.22, 0.08], [79, 0.32, 0.4]].forEach(([m, t, d]) => {
                tone({ f: mtof(m), t, d, type: 'square', v: 0.07 });
                tone({ f: mtof(m - 12), t, d, type: 'triangle', v: 0.08 });
            });
        },
        sad() { [[67, 0, 0.22], [63, 0.24, 0.45]].forEach(([m, t, d]) => tone({ f: mtof(m), f2: mtof(m - 0.5), t, d, type: 'triangle', v: 0.1, vib: 6 })); },
        twirl() { tone({ f: 400, f2: 1600, d: 0.45, type: 'triangle', v: 0.07, vib: 14 }); },
        // зевок её голосом: долгое «а-а-о» сверху вниз
        yawn() {
            if (!live()) return;
            const P = VOICES[voiceId];
            blip(ac, sfxBus, { f: mtof(P.base - 2), f2: mtof(P.base - 11), d: 0.85, v: 0.06, P, chirp: 2, sustain: 0.6, bright: 0.6, vib: 4 });
        },
        snore() { tone({ f: 110, f2: 90, d: 0.5, type: 'sawtooth', v: 0.025 }); },
        idea() { tone({ f: mtof(88), d: 0.08, type: 'square', v: 0.05 }); tone({ f: mtof(95), t: 0.08, d: 0.18, type: 'square', v: 0.05 }); },
        // хихиканье её голосом: «хи-хи-хи-хи» с лёгким спуском
        giggle() {
            if (!live()) return;
            const P = VOICES[voiceId];
            [0, 1, 2, 3, 4].forEach(i => blip(ac, sfxBus, {
                t: i * P.step * 1.4, f: mtof(P.base + 5 + (i % 2) * 2 - i * 0.5), f2: mtof(P.base + 6 - i * 0.5),
                d: P.dur * 1.2, v: 0.09, P, chirp: 4, bright: 1.3
            }));
        },
        sniff() { noise({ f: 2500, f2: 1200, q: 3, d: 0.22, v: 0.05 }); },
        sneeze() {
            noise({ f: 3000, f2: 900, q: 0.8, d: 0.28, v: 0.32 });
            tone({ f: 900, f2: 300, d: 0.2, type: 'triangle', v: 0.1 });
        },
        // портал: открытие — закручивающийся вихрь вверх, закрытие — схлопывание вниз
        portal(open) {
            if (open) {
                noise({ f: 300, f2: 2400, q: 2, d: 0.6, v: 0.12 });
                tone({ f: 180, f2: 880, d: 0.55, type: 'sine', v: 0.1, vib: 11 });
                [76, 80, 83, 88].forEach((m, i) => tone({ f: mtof(m), t: 0.12 + i * 0.06, d: 0.18, type: 'triangle', v: 0.04 }));
            } else {
                noise({ f: 2200, f2: 260, q: 2, d: 0.4, v: 0.1 });
                tone({ f: 700, f2: 140, d: 0.35, type: 'sine', v: 0.09, vib: 9 });
            }
        },
        // смена образа: блестящий перелив вверх
        sparkle() { [79, 83, 86, 91, 95].forEach((m, i) => tone({ f: mtof(m), t: i * 0.045, d: 0.14, type: 'triangle', v: 0.06 })); },
        // покраска: мягкое «шшурх» валика, шлепок краски, скрип мокрой губки
        roll() { noise({ f: 420 + Math.random() * 120, filter: 'lowpass', d: 0.13, v: 0.06 }); },
        splat() {
            noise({ f: 700, f2: 160, filter: 'lowpass', d: 0.22, v: 0.22 });
            tone({ f: 220, f2: 80, d: 0.12, type: 'sine', v: 0.1 });
        },
        squeak() {
            const f = 1700 + Math.random() * 700;
            tone({ f, f2: f * 1.25, d: 0.07, type: 'sine', v: 0.035, vib: 25 });
            noise({ f: 3200, q: 4, d: 0.08, v: 0.025 });
        },
        // поёт текущее слово: нота пентатоники, выбранная по слогу
        // поёт её голосом: гласная берётся из слога слова, у Лии — ниже
        singNote(i, word) {
            if (!live()) return;
            const scale = [72, 74, 76, 79, 81, 84], w = (word || 'la').toLowerCase();
            const c = w.charCodeAt(i % Math.max(1, w.length)) || 0;
            const P = VOICES[voiceId], m = scale[(c + i) % scale.length] + P.sing - 3;
            const [, br] = vowelAt(w, i % Math.max(1, w.length));
            blip(ac, sfxBus, { f: mtof(m), d: 0.26, v: 0.09, P, chirp: 1, sustain: 0.7, bright: br, vib: 6 });
        }
    };

    // ---------- музыка (собственные 8-битные мелодии, секвенсор с упреждением) ----------
    const _ = null;
    const TRACKS = {
        // «подкрадывание»: тихий пиццикато-бас и редкие капли сверху
        sneak: {
            dt: 0.19,
            bass: [45, _, 52, _, 45, _, 48, 47, 45, _, 52, _, 50, _, 48, 44],
            top: [_, 76, _, _, _, 79, _, 77, _, 76, _, _, 74, _, _, 71],
            play(i, t) {
                const b = this.bass[i % 16], h = this.top[i % 16];
                if (b) tone({ f: mtof(b), t, d: 0.1, type: 'triangle', v: 0.16, bus: musicBus });
                if (h) tone({ f: mtof(h), t, d: 0.05, type: 'triangle', v: 0.06, bus: musicBus });
            }
        },
        // «погоня»: быстрый чиптюн
        chase: {
            dt: 0.09,
            lead: [69, _, 72, _, 76, 74, 72, _, 69, _, 67, 69, 72, _, 74, _,
                76, _, 79, _, 81, 79, 76, _, 74, _, 72, 74, 76, _, 72, _],
            bass: [45, 57, 45, 57, 43, 55, 43, 55, 41, 53, 41, 53, 43, 55, 44, 56],
            play(i, t) {
                const l = this.lead[i % 32];
                if (l) tone({ f: mtof(l), t, d: 0.08, type: 'square', v: 0.05, bus: musicBus });
                if (i % 2 === 0) tone({ f: mtof(this.bass[(i / 2) % 16]), t, d: 0.08, type: 'triangle', v: 0.14, bus: musicBus });
                if (i % 2 === 1) noise({ t, f: 7000, filter: 'highpass', d: 0.03, v: 0.04, bus: musicBus });
                if (i % 8 === 0) noise({ t, f: 120, filter: 'lowpass', d: 0.08, v: 0.2, bus: musicBus });
            }
        }
    };
    let track = null, step = 0, nextTime = 0, timer = null;
    function schedule() {
        if (!ac || !track || !live()) return;
        if (!setting('MASCOT_MUSIC', true)) return;
        const tr = TRACKS[track];
        if (nextTime < ac.currentTime) nextTime = ac.currentTime + 0.03;
        while (nextTime < ac.currentTime + 0.2) {
            tr.play(step, nextTime - ac.currentTime);
            step++; nextTime += tr.dt;
        }
    }
    function music(name) {
        if (name === track) return;
        track = name || null; step = 0;
        if (ac) nextTime = ac.currentTime + 0.05;
        if (track && !timer) timer = setInterval(schedule, 40);
        if (!track && timer) { clearInterval(timer); timer = null; }
    }

    function setMuted(m) {
        muted = m;
        LUMI.store.set('muted', m ? '1' : '0');
        if (master) master.gain.setTargetAtTime(m ? 0 : setting('MASCOT_VOLUME', 0.5), ac.currentTime, 0.05);
        if (!m) unlock();
    }

    LUMI.audio = { sfx: S, voice, setVoice, measureVoice, music, unlock, isMuted: () => muted, setMuted };
})();

// ===== src/lang.js =====
// Языки Люми и Лии: все реплики и подписи меню 🎨.
// Язык выбирается в меню 🎨 → «Language»; по умолчанию — настройка lang (запоминается в браузере).
// LINES: ключ → { mood?, en, de, uk, ru }; значение — строка или список вариантов (берётся случайный).
// mood (sad / scared / giggle) задаёт интонацию голоса, чтобы она грустила и пугалась на любом языке.
LUMI.lang = {
    LANGS: { en: 'English', de: 'Deutsch', uk: 'Українська', ru: 'Русский' },

    LINES: {
        hover: {
            en: ['Hehe~ ♪', 'Hm? ☺', 'That tickles!', 'Oh, hi you!'],
            de: ['Hehe~ ♪', 'Hm? ☺', 'Kitzelt!', 'Na du?'],
            uk: ['Хі-хі~ ♪', 'Хм? ☺', 'Лоскотно!', 'О, привіт!'],
            ru: ['Хи-хи~ ♪', 'Хм? ☺', 'Щекотно!', 'О, привет!']
        },
        bye: {
            en: ['Bye! ✨', 'See you soon!', "I'll be back~"],
            de: ['Tschüss! ✨', 'Bis bald!', 'Ich komme wieder~'],
            uk: ['Бувай! ✨', 'До зустрічі!', 'Я ще повернуся~'],
            ru: ['Пока! ✨', 'До встречи!', 'Я ещё вернусь~']
        },
        hello: {
            en: ['Hello! ✨', 'Here I am! ♪', 'Ta-da~'],
            de: ['Hallo! ✨', 'Da bin ich! ♪', 'Ta-da~'],
            uk: ['Привіт! ✨', 'А ось і я! ♪', 'Та-да~'],
            ru: ['Привет! ✨', 'А вот и я! ♪', 'Та-да~']
        },
        introLia: { en: "Hi, I'm Lia ✨", de: 'Hallo, ich bin Lia ✨', uk: 'Привіт, я Лія ✨', ru: 'Привет, я Лия ✨' },
        introLumi: { en: 'Lumi is back! ♪', de: 'Lumi ist wieder da! ♪', uk: 'Люмі повернулася! ♪', ru: 'Люми вернулась! ♪' },
        langSet: {
            en: 'I speak English now! ✨', de: 'Jetzt spreche ich Deutsch! ✨',
            uk: 'Тепер я говорю українською! ✨', ru: 'Теперь я говорю по-русски! ✨'
        },
        wipeFirst: { en: 'Wipe it first! 🧽', de: 'Erst wegwischen! 🧽', uk: 'Спершу витри! 🧽', ru: 'Сначала сотри! 🧽' },
        newLook: {
            en: ['New look! ✨', 'Pretty? ☺', 'I like it!', 'Wow~'],
            de: ['Neuer Look! ✨', 'Hübsch? ☺', 'Gefällt mir!', 'Wow~'],
            uk: ['Новий образ! ✨', 'Гарно? ☺', 'Мені подобається!', 'Вау~'],
            ru: ['Новый образ! ✨', 'Красиво? ☺', 'Мне нравится!', 'Вау~']
        },
        right: {
            en: ['Correct!', 'Exactly!', 'Super!', 'Great!', 'Awesome!'],
            de: ['Richtig!', 'Genau!', 'Super!', 'Prima!', 'Klasse!'],
            uk: ['Правильно!', 'Точно!', 'Супер!', 'Чудово!', 'Клас!'],
            ru: ['Правильно!', 'Точно!', 'Супер!', 'Отлично!', 'Класс!']
        },
        wrong: {
            mood: 'sad',
            en: ['Oh no…', 'Almost!', 'No worries!', 'Try again!'],
            de: ['Oh nein…', 'Fast!', 'Nicht schlimm!', 'Nochmal!'],
            uk: ['Ой ні…', 'Майже!', 'Нічого страшного!', 'Ще раз!'],
            ru: ['Ой нет…', 'Почти!', 'Ничего страшного!', 'Ещё раз!']
        },
        hop: {
            en: ['Hop!', 'Oof… high!', 'And… hup!'],
            de: ['Hopp!', 'Uff… hoch!', 'Und… hepp!'],
            uk: ['Гоп!', 'Ух… високо!', 'І… гоп!'],
            ru: ['Гоп!', 'Ух… высоко!', 'И… хоп!']
        },
        hi: {
            en: ['Hello!', 'Hi!', 'Hey there!', 'Howdy!', 'Yo!'],
            de: ['Hallo!', 'Hi!', 'Guten Tag!', 'Na?', 'Servus!'],
            uk: ['Привіт!', 'Хай!', 'Добрий день!', 'Як справи?', 'Агов!'],
            ru: ['Привет!', 'Хай!', 'Добрый день!', 'Как дела?', 'Эй!']
        },
        flipDone: {
            en: ['Ta-da! ✨', 'Hup!', 'Perfect!', 'Yay~'],
            de: ['Ta-da! ✨', 'Hopp!', 'Perfekt!', 'Yay~'],
            uk: ['Та-да! ✨', 'Гоп!', 'Ідеально!', 'Єй~'],
            ru: ['Та-да! ✨', 'Хоп!', 'Идеально!', 'Ура~']
        },
        busyPaint: {
            en: ["Shh, I'm painting! 🎨", 'Psst, art! ✨'],
            de: ['Nicht stören, ich male! 🎨', 'Pssst, Kunst! ✨'],
            uk: ['Не заважай, я малюю! 🎨', 'Тсс, мистецтво! ✨'],
            ru: ['Не мешай, я рисую! 🎨', 'Тсс, искусство! ✨']
        },
        awake: { en: "!? I'm awake!", de: '!? Ich bin wach!', uk: '!? Я не сплю!', ru: '!? Я не сплю!' },
        poke: {
            en: ['Hehe ♥', 'Keep going!', 'Super!', 'You got this!', 'Nice!'],
            de: ['Hehe ♥', 'Lern weiter!', 'Super!', 'Du schaffst das!', 'Toll!'],
            uk: ['Хе-хе ♥', 'Так тримати!', 'Супер!', 'Ти зможеш!', 'Круто!'],
            ru: ['Хе-хе ♥', 'Так держать!', 'Супер!', 'Ты сможешь!', 'Круто!']
        },
        ouch: {
            mood: 'scared',
            en: ['Ow!', 'Ouch!', 'Owie~', 'Oof!'],
            de: ['Au!', 'Autsch!', 'Aua~', 'Ouch!'],
            uk: ['Ай!', 'Ой!', 'Ая~', 'Ауч!'],
            ru: ['Ай!', 'Ой!', 'Ая~', 'Ауч!']
        },
        knocked: {
            mood: 'scared',
            en: ['Ow!', 'Kyaa!', 'Eek!'], de: ['Au!', 'Kyaa!', 'Eek!'],
            uk: ['Ай!', 'Кяа!', 'Ііі!'], ru: ['Ай!', 'Кья!', 'Иии!']
        },
        grab: {
            mood: 'giggle',
            en: ['Hehe! ♪', 'Mine!', 'Got it!', 'Nya-ha!'],
            de: ['Hehe! ♪', 'Meins!', 'Hab dich!', 'Nya-ha!'],
            uk: ['Хе-хе! ♪', 'Моє!', 'Попалося!', 'Ня-ха!'],
            ru: ['Хе-хе! ♪', 'Моё!', 'Попалось!', 'Ня-ха!']
        },
        giveUp: { mood: 'sad', en: 'Fine, here… 🙄', de: 'Na gut, hier… 🙄', uk: 'Гаразд, тримай… 🙄', ru: 'Ладно, держи… 🙄' },
        tease: {
            mood: 'giggle',
            en: ['Hehe~', 'Catch me!', 'Hihi!', 'Too slow!', 'Na-na-na~'],
            de: ['Hehe~', 'Fang mich!', 'Hihi!', 'Zu langsam!', 'Na-na-na~'],
            uk: ['Хе-хе~', 'Спіймай мене!', 'Хі-хі!', 'Заповільно!', 'На-на-на~'],
            ru: ['Хе-хе~', 'Поймай меня!', 'Хи-хи!', 'Слишком медленно!', 'На-на-на~']
        },
        caught: {
            mood: 'sad',
            en: ['Hmph… caught.', 'Okay, okay~', 'Aww!'],
            de: ['Hmpf… erwischt.', 'Na gut~', 'Schade!'],
            uk: ['Хмф… спіймали.', 'Ну гаразд~', 'Шкода!'],
            ru: ['Хмф… поймали.', 'Ну ладно~', 'Жалко!']
        },
        cry: {
            mood: 'sad',
            en: ['Uwaa… 😢', 'Sniff… ow…', 'Hic…', 'Meanie…'],
            de: ['Uwaa… 😢', 'Hnf… aua…', 'Hiks…', 'Gemein…'],
            uk: ['Уваа… 😢', 'Хнф… боляче…', 'Хлип…', 'Злюка…'],
            ru: ['Уваа… 😢', 'Хнык… больно…', 'Хлюп…', 'Злюка…']
        },
        giggle: {
            mood: 'giggle',
            en: ['Hihi~ ♪', 'Hehe, just kidding!', 'Giggle~ ♥'],
            de: ['Hihi~ ♪', 'Hehe, war nur Spaß!', 'Kicher~ ♥'],
            uk: ['Хі-хі~ ♪', 'Хе-хе, жартую!', 'Хі-хі-хі~ ♥'],
            ru: ['Хи-хи~ ♪', 'Хе-хе, шучу!', 'Хи-хи-хи~ ♥']
        },
        paintStart: {
            en: ['Art time! 🎨', 'This needs color! 🎨', "I'll paint something! ✨"],
            de: ['Zeit für Kunst! 🎨', 'Hier fehlt Farbe! 🎨', 'Ich male was! ✨'],
            uk: ['Час мистецтва! 🎨', 'Тут бракує фарб! 🎨', 'Намалюю щось! ✨'],
            ru: ['Время искусства! 🎨', 'Тут не хватает красок! 🎨', 'Нарисую что-нибудь! ✨']
        },
        refill: {
            en: ['More paint!', 'Refill~', 'Just a bit more! ♪'],
            de: ['Mehr Farbe!', 'Nachfüllen~', 'Noch ein bisschen! ♪'],
            uk: ['Ще фарби!', 'Доливаю~', 'Ще трішки! ♪'],
            ru: ['Ещё краски!', 'Подливаю~', 'Ещё чуть-чуть! ♪']
        },
        paintDone: {
            en: ['Ta-da! Pretty, right? 🎨✨', 'My masterpiece! ✨', 'Sooo colorful! ♥'],
            de: ['Ta-da! Schön, oder? 🎨✨', 'Mein Meisterwerk! ✨', 'Sooo bunt! ♥'],
            uk: ['Та-да! Гарно ж? 🎨✨', 'Мій шедевр! ✨', 'Таак яскраво! ♥'],
            ru: ['Та-да! Красиво же? 🎨✨', 'Мой шедевр! ✨', 'Таак ярко! ♥']
        },
        wipeStart: {
            mood: 'scared',
            en: ["Hey! Don't wipe it! 😱", 'Nooo! My picture!', 'What are you doing?! 😱'],
            de: ['Hey! Nicht wegwischen! 😱', 'Neeein! Mein Bild!', 'Was machst du da?! 😱'],
            uk: ['Гей! Не стирай! 😱', 'Ні-і! Мій малюнок!', 'Що ти робиш?! 😱'],
            ru: ['Эй! Не стирай! 😱', 'Не-ет! Мой рисунок!', 'Что ты делаешь?! 😱']
        },
        wipeHalf: {
            mood: 'sad',
            en: ['Half gone?! 😭', 'Not all of it… please!', 'My artwork… 😢'],
            de: ['Halb weg?! 😭', 'Nicht alles… bitte!', 'Mein Kunstwerk… 😢'],
            uk: ['Половини вже нема?! 😭', 'Не все… будь ласка!', 'Мій шедевр… 😢'],
            ru: ['Половины уже нет?! 😭', 'Не всё… пожалуйста!', 'Мой шедевр… 😢']
        },
        wiped: {
            mood: 'sad',
            en: 'Aww… it was so pretty! 😢', de: 'Menno… war doch so schön! 😢',
            uk: 'Ну блін… було ж гарно! 😢', ru: 'Ну блин… было же красиво! 😢'
        },
        dragHead: {
            mood: 'scared',
            en: ['Hey! Put me down!', 'Eek! My hair!', 'Hiii~!', 'Where to?!'],
            de: ['Hey! Lass mich runter!', 'Eek! Meine Haare!', 'Hiii~!', 'Wohin denn?!'],
            uk: ['Гей! Постав мене!', 'Ай! Моє волосся!', 'Ііі~!', 'Куди?!'],
            ru: ['Эй! Поставь меня!', 'Ай! Мои волосы!', 'Иии~!', 'Куда?!']
        },
        dragFoot: {
            mood: 'scared',
            en: ['Waaah! Not my foot!', 'Kyaa! Upside down!', 'Nooo~!', 'Help!'],
            de: ['Waaah! Nicht am Fuß!', 'Kyaa! Kopfüber!', 'Neeein~!', 'Hilfe!'],
            uk: ['Ваа! Не за ногу!', 'Кяа! Догори дриґом!', 'Ні-і~!', 'Рятуйте!'],
            ru: ['Ваа! Не за ногу!', 'Кья! Вверх ногами!', 'Не-ет~!', 'Спасите!']
        },
        fly: {
            mood: 'scared',
            en: ['Wheee~!', 'Kyaaa!', "I'm flyyying!", 'Uwaaa!'],
            de: ['Wiiiii~!', 'Kyaaa!', 'Ich fliiiege!', 'Uwaaa!'],
            uk: ['Уііі~!', 'Кяаа!', 'Я лечууу!', 'Уваа!'],
            ru: ['Уиии~!', 'Кьяа!', 'Я летааю!', 'Уваа!']
        },
        bonk: {
            mood: 'scared',
            en: ['Ouch!', 'Ow!', 'Bonk!', 'Uwa!', 'Owie!'],
            de: ['Autsch!', 'Ai!', 'Bonk!', 'Uwa!', 'Aua!'],
            uk: ['Ой!', 'Ай!', 'Бум!', 'Ува!', 'Ая!'],
            ru: ['Ой!', 'Ай!', 'Бум!', 'Ува!', 'Ая!']
        },
        landed: {
            en: ['Ta-da! ✨', 'Nailed it! ♪', '10 points!'],
            de: ['Ta-da! ✨', 'Gelandet! ♪', '10 Punkte!'],
            uk: ['Та-да! ✨', 'Приземлилась! ♪', '10 балів!'],
            ru: ['Та-да! ✨', 'Приземлилась! ♪', '10 баллов!']
        },
        fell: {
            mood: 'sad',
            en: ['Owie…', 'Uuugh…', 'Ouch!', 'Stars… ✨', 'Plop…'],
            de: ['Aua…', 'Uuugh…', 'Autsch!', 'Sterne… ✨', 'Plumps…'],
            uk: ['Ая…', 'Ууух…', 'Ой!', 'Зірочки… ✨', 'Гуп…'],
            ru: ['Ая…', 'Ууух…', 'Ой!', 'Звёздочки… ✨', 'Бух…']
        },
        dizzy: {
            mood: 'scared',
            en: ["I'm dizzy~ 😵", 'Wheee~!', 'Stop, stop!'],
            de: ['Mir ist schwindelig~ 😵', 'Wiii~!', 'Halt, halt!'],
            uk: ['Голова паморочиться~ 😵', 'Уііі~!', 'Стоп, стоп!'],
            ru: ['Голова кружится~ 😵', 'Уиии~!', 'Стой, стой!']
        },
        hangFoot: {
            en: ['Let go! 😤', 'My skirt!', 'Blood rushing to my head…', 'Hmph!'],
            de: ['Lass los! 😤', 'Mein Rock!', 'Das Blut läuft in den Kopf…', 'Hmpf!'],
            uk: ['Відпусти! 😤', 'Моя спідничка!', 'Кров у голову б’є…', 'Хмф!'],
            ru: ['Отпусти! 😤', 'Моя юбка!', 'Кровь в голову…', 'Хмф!']
        },
        hangHead: {
            en: ['Put me down~', 'Can I fly?', 'Hmph!', 'Great…'],
            de: ['Lass mich runter~', 'Ich kann fliegen?', 'Hmpf!', 'Na toll…'],
            uk: ['Постав мене~', 'Я вмію літати?', 'Хмф!', 'Чудово…'],
            ru: ['Поставь меня~', 'Я умею летать?', 'Хмф!', 'Отлично…']
        },
        bounce: { en: ['Oof!', 'Boing!', 'Hup!'], de: ['Uff!', 'Boing!', 'Hopp!'], uk: ['Ух!', 'Бойнг!', 'Гоп!'], ru: ['Ух!', 'Бойнг!', 'Хоп!'] },
        angryHard: {
            mood: 'sad',
            en: ['That was too much! 😤', 'Meanie!! 😭', 'No more throwing!'],
            de: ['Das war zu doll! 😤', 'Gemein!! 😭', 'Nie wieder werfen!'],
            uk: ['Це вже занадто! 😤', 'Злюка!! 😭', 'Більше не кидай!'],
            ru: ['Это уже слишком! 😤', 'Злюка!! 😭', 'Больше не кидай!']
        },
        afterThrow: {
            mood: 'sad',
            en: ['Hmph!', 'Everything is spinning~', 'Again? …No!', 'Phew…'],
            de: ['Hmpf!', 'Mir dreht sich alles~', 'Nochmal? …Nein!', 'Puh…'],
            uk: ['Хмф!', 'Усе крутиться~', 'Ще раз? …Ні!', 'Фух…'],
            ru: ['Хмф!', 'Всё кружится~', 'Ещё раз? …Нет!', 'Фух…']
        },
        stillFun: { mood: 'giggle', en: '…hihi, still fun~', de: '…hihi, trotzdem lustig~', uk: '…хі-хі, але весело~', ru: '…хи-хи, но весело~' },
        stretch: { en: 'Phew~', de: 'Fuuh~', uk: 'Фуух~', ru: 'Фуух~' },
        aha: { en: 'Aha!', de: 'Aha!', uk: 'Ага!', ru: 'Ага!' },
        sneeze1: { en: 'A… a…', de: 'A… a…', uk: 'А… а…', ru: 'А… а…' },
        sneeze2: { en: 'Achoo!', de: 'Hatschi!', uk: 'Апчхи!', ru: 'Апчхи!' },
        sneeze3: {
            en: ['Excuse me~', 'Hehe…', 'Bless me!'],
            de: ["'tschuldigung~", 'Hehe…', 'Gesundheit, ich!'],
            uk: ['Перепрошую~', 'Хе-хе…', 'Будь здорова, я!'],
            ru: ['Извините~', 'Хе-хе…', 'Будь здорова, я!']
        },
        hic: { en: 'hic!', de: 'hic!', uk: 'ік!', ru: 'ик!' },
        cursorHi: {
            en: ['Hi! 👋', 'Oh, hello!', 'There you are!'],
            de: ['Hi! 👋', 'Oh, hallo!', 'Da bist du ja!'],
            uk: ['Привіт! 👋', 'О, привіт!', 'Ось і ти!'],
            ru: ['Привет! 👋', 'О, привет!', 'Вот и ты!']
        }
    },

    // подписи меню 🎨 и подсказки кнопок
    UI: {
        en: {
            kid: 'Lumi', adult: 'Lia (grown-up)', lumi: 'Lumi', lia: 'Lia',
            who: 'Character', hair: 'Hair color', style: 'Hairstyle', outfit: 'Outfit', color: 'Outfit color', lang: 'Language',
            events: 'Events', steal: '🖐 Word stealing', paint: '🎨 Screen painting', now: 'Right now', reset: 'Reset', close: 'Close',
            hairs: { rainbow: 'Rainbow', sky: 'Sky blue', pink: 'Pink', lilac: 'Lilac', blonde: 'Blonde', silver: 'Silver', ink: 'Black', cherry: 'Cherry', mint: 'Mint', copper: 'Copper' },
            styles: { long: 'Long', ponytail: 'Ponytail', bob: 'Bob', buns: 'Buns', braid: 'Braid' },
            outfits: { sailor: 'Sailor', hoodie: 'Hoodie', dress: 'Dress', sweater: 'Sweater' },
            customize: n => 'Customize ' + n, soundOn: n => 'Turn on ' + n + "'s sounds", soundOff: n => 'Mute ' + n,
            portalOut: n => 'Send ' + n + ' into the portal', portalIn: n => 'Call ' + n + ' from the portal',
            bucket: 'Paint bucket', sponge: 'Sponge: wipe the paint',
            rate: r => !r ? 'never' : r < 1 ? 'every ' + Math.round(1 / r) + ' min' : r === 1 ? 'once a minute' : Math.round(r) + ' times a minute'
        },
        de: {
            kid: 'Lumi', adult: 'Lia (erwachsen)', lumi: 'Lumi', lia: 'Lia',
            who: 'Figur', hair: 'Haarfarbe', style: 'Frisur', outfit: 'Kleidung', color: 'Kleidungsfarbe', lang: 'Sprache',
            events: 'Ereignisse', steal: '🖐 Wörter klauen', paint: '🎨 Bildschirm bemalen', now: 'Jetzt sofort', reset: 'Zurücksetzen', close: 'Schließen',
            hairs: { rainbow: 'Regenbogen', sky: 'Himmelblau', pink: 'Rosa', lilac: 'Flieder', blonde: 'Blond', silver: 'Silber', ink: 'Schwarz', cherry: 'Kirsche', mint: 'Minze', copper: 'Kupfer' },
            styles: { long: 'Lang', ponytail: 'Pferdeschwanz', bob: 'Bob', buns: 'Dutts', braid: 'Zopf' },
            outfits: { sailor: 'Matrose', hoodie: 'Hoodie', dress: 'Kleid', sweater: 'Pullover' },
            customize: n => n + ' anpassen', soundOn: n => n + 's Töne an', soundOff: n => n + ' stummschalten',
            portalOut: n => n + ' ins Portal schicken', portalIn: n => n + ' aus dem Portal rufen',
            bucket: 'Farbeimer', sponge: 'Schwamm: Farbe wegwischen',
            rate: r => !r ? 'nie' : r < 1 ? 'alle ' + Math.round(1 / r) + ' Min.' : r === 1 ? 'einmal pro Minute' : Math.round(r) + '-mal pro Minute'
        },
        uk: {
            kid: 'Люмі', adult: 'Лія (доросла)', lumi: 'Люмі', lia: 'Лію',
            who: 'Персонаж', hair: 'Колір волосся', style: 'Зачіска', outfit: 'Одяг', color: 'Колір одягу', lang: 'Мова',
            events: 'Події', steal: '🖐 Крадіжка слів', paint: '🎨 Розфарбовування', now: 'Просто зараз', reset: 'Скинути', close: 'Закрити',
            hairs: { rainbow: 'Веселка', sky: 'Блакитний', pink: 'Рожевий', lilac: 'Бузковий', blonde: 'Блонд', silver: 'Срібло', ink: 'Чорний', cherry: 'Вишня', mint: "М'ята", copper: 'Мідь' },
            styles: { long: 'Довге', ponytail: 'Хвостик', bob: 'Каре', buns: 'Гульки', braid: 'Коса' },
            outfits: { sailor: 'Матроска', hoodie: 'Худі', dress: 'Сукня', sweater: 'Светр' },
            customize: n => 'Вигляд: ' + n, soundOn: n => 'Увімкнути звуки', soundOff: n => 'Вимкнути звуки',
            portalOut: n => 'Відправити ' + n + ' в портал', portalIn: n => 'Покликати ' + n + ' з порталу',
            bucket: 'Відро з фарбою', sponge: 'Губка: зітри фарбу',
            rate: r => {
                if (!r) return 'ніколи';
                if (r < 1) return 'раз на ' + Math.round(1 / r) + ' хв';
                if (r === 1) return 'раз на хвилину';
                const n = Math.round(r);
                return n + (n % 10 >= 2 && n % 10 <= 4 && (n < 10 || n > 20) ? ' рази' : ' разів') + ' на хвилину';
            }
        },
        ru: {
            kid: 'Люми', adult: 'Лия (взрослая)', lumi: 'Люми', lia: 'Лию',
            who: 'Персонаж', hair: 'Цвет волос', style: 'Причёска', outfit: 'Одежда', color: 'Цвет одежды', lang: 'Язык',
            events: 'События', steal: '🖐 Кража слов', paint: '🎨 Покраска экрана', now: 'Прямо сейчас', reset: 'Сбросить', close: 'Закрыть',
            hairs: { rainbow: 'Радуга', sky: 'Голубой', pink: 'Розовый', lilac: 'Сиреневый', blonde: 'Блонд', silver: 'Серебро', ink: 'Чёрный', cherry: 'Вишня', mint: 'Мята', copper: 'Медь' },
            styles: { long: 'Длинные', ponytail: 'Хвостик', bob: 'Каре', buns: 'Пучки', braid: 'Коса' },
            outfits: { sailor: 'Матроска', hoodie: 'Худи', dress: 'Платье', sweater: 'Свитер' },
            customize: n => 'Внешний вид: ' + n, soundOn: n => 'Включить звуки', soundOff: n => 'Выключить звуки',
            portalOut: n => 'Отправить ' + n + ' в портал', portalIn: n => 'Позвать ' + n + ' из портала',
            bucket: 'Ведро с краской', sponge: 'Губка: сотри краску',
            rate: r => {
                if (!r) return 'никогда';
                if (r < 1) return 'раз в ' + Math.round(1 / r) + ' мин';
                if (r === 1) return 'раз в минуту';
                const n = Math.round(r);
                return n + (n % 10 >= 2 && n % 10 <= 4 && (n < 10 || n > 20) ? ' раза' : ' раз') + ' в минуту';
            }
        }
    }
};

// ===== src/core.js =====
// Пиксельный маскот «Люми» — гуляет по краям элементов страницы и по низу окна.
// Спрайт рисуется процедурно: волосы и юбка реагируют на скорость (ветер в прыжке).
// LUMI.startCore(CFG) запускает её один раз и возвращает объект управления (см. src/api.js).
LUMI.startCore = function (CFG) {
    // настройки (src/config.js); частоты — значения по умолчанию, в меню 🎨 → «События» их можно поменять
    const MASCOT_STEALS_PER_MINUTE = CFG.steal;
    const MASCOT_PAINTS_PER_MINUTE = CFG.paint;
    const MASCOT_FLEE_GIVE_UP_SECONDS = CFG.fleeSeconds;
    const MASCOT_SOUND_ON = CFG.sound;
    const MASCOT_CUSTOMIZE = CFG.customize;
    const MASCOT_TOGGLE = CFG.toggle;
    const store = LUMI.store;

    const PAL = {
        K: '#1a1433',                 // контур
        B: '#4fb8e8', b: '#2c86c4', h: '#a8e8ff', // волосы
        S: '#ffe3cf', s: '#e8857a',   // кожа, рот
        E: '#1f6fa8', C: '#ff98ad',   // глаза, румянец
        W: '#fbfbff', w: '#cfd6ea',   // блузка
        L: '#3f6fd1',                 // воротник
        N: '#2b3a67', n: '#1d2850', P: '#ffffff', // юбка, полоска
        R: '#ff4d6d', D: '#5a3a2e', Y: '#ffd23f', // бант, туфли, заколка
        O: '#2b2f45',                 // спортивные шортики под юбкой
        m: '#c2455a',                 // рот (открытый) — свой цвет, не зависит от банта
        q: '#efc3a6',                 // тень кожи под подбородком
        G: '#8d93ad',                 // ручка валика
        Z: '#ff7ab8', z: '#d9578f'    // краска на валике (меняется под цвет полосы)
    };

    // Холст с большим запасом: волосы в прыжке/сидя не должны упираться в край.
    const W = 60, H = 78, FOOT = 55, CX = 30;

    // Пропорции персонажей (в пикселях спрайта от макушки): h — рост, sh — плечи, top — верх кофты,
    // waist — талия/верх юбки, skirt — длина юбки, sTop..hip — шортики, knee/foot — колени/стопы,
    // sit* — поза сидя, com — центр масс, arm/hair — множители длины рук и волос.
    const BODIES = {
        kid: { name: 'Люми', h: 30, sh: 14, top: 13, waist: 19, skirt: 4.4, sTop: 20, hip: 23, knee: 26, foot: 29, sit: 8, sitHip: 22, sitKnee: 23, sitFoot: 27, com: 17, arm: 1, hair: 1, adult: false },
        adult: { name: 'Лия (взрослая)', h: 37, sh: 15, top: 14, waist: 22, skirt: 6, sTop: 23, hip: 26, knee: 31, foot: 36, sit: 11, sitHip: 25, sitKnee: 26, sitFoot: 31, com: 21, arm: 1.3, hair: 1.2, adult: true }
    };
    let M = BODIES.kid, HEAD_TOP = FOOT - M.h;

    const HEX = {};
    for (const k in PAL) HEX[k] = [1, 3, 5].map(i => parseInt(PAL[k].slice(i, i + 2), 16));
    // волосы: [насыщенность, светлота] для основного цвета, тени и блика
    const RAINBOW = { B: [0.85, 0.62], b: [0.8, 0.45], h: [0.95, 0.86] };
    function hsl(h, s, l) {
        const a = s * Math.min(l, 1 - l);
        const f = n => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); };
        return [f(0), f(8), f(4)];
    }
    const toHex = rgb => '#' + rgb.map(v => v.toString(16).padStart(2, '0')).join('');
    const toRgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    const shade = (hex, k) => toHex(toRgb(hex).map(v => Math.max(0, Math.min(255, Math.round(v * k)))));

    // ---------- внешний вид (меню кастомизации, хранится в браузере) ----------
    const HAIR_COLORS = {
        rainbow: { name: 'Радуга' },
        sky: { name: 'Голубой', hsl: [200, 0.78, 0.6] },
        pink: { name: 'Розовый', hsl: [330, 0.8, 0.72] },
        lilac: { name: 'Сиреневый', hsl: [270, 0.6, 0.7] },
        blonde: { name: 'Блонд', hsl: [45, 0.85, 0.66] },
        silver: { name: 'Серебро', hsl: [220, 0.12, 0.8] },
        ink: { name: 'Чёрный', hsl: [235, 0.3, 0.2] },
        cherry: { name: 'Вишня', hsl: [355, 0.7, 0.5] },
        mint: { name: 'Мята', hsl: [160, 0.55, 0.62] },
        copper: { name: 'Медь', hsl: [20, 0.7, 0.5] }
    };
    const HAIRSTYLES = { long: 'Длинные', ponytail: 'Хвостик', bob: 'Каре', buns: 'Пучки', braid: 'Коса' };
    const OUTFITS = { sailor: 'Матроска', hoodie: 'Худи', dress: 'Платье', sweater: 'Свитер' };
    const OUTFIT_COLORS = {
        navy: '#2b3a67', sky: '#3f8fd8', red: '#c8364f', pink: '#e77fb0',
        green: '#2f8f6a', purple: '#6b48c8', orange: '#e8813a', black: '#2a2a33'
    };
    // lang — язык её реплик и меню (en / de / uk / ru), по умолчанию английский
    // настройка look задаёт вид по умолчанию, lang — язык по умолчанию; неизвестные значения отбрасываются ниже
    const DEFAULT_LOOK = { who: 'kid', hair: 'rainbow', style: 'long', outfit: 'sailor', color: 'navy', lang: 'en' };
    (() => {
        const want = { ...(CFG.look || {}), lang: CFG.lang };
        const ok = { who: BODIES, hair: HAIR_COLORS, style: HAIRSTYLES, outfit: OUTFITS, color: OUTFIT_COLORS, lang: LUMI.lang.LANGS };
        for (const k in ok) if (want[k] && ok[k][want[k]]) DEFAULT_LOOK[k] = want[k];
    })();
    let look = (() => {
        try {
            const l = { ...DEFAULT_LOOK, ...JSON.parse(store.get('look') || '{}') };
            if (!HAIR_COLORS[l.hair]) l.hair = DEFAULT_LOOK.hair;
            if (!HAIRSTYLES[l.style]) l.style = DEFAULT_LOOK.style;
            if (!OUTFITS[l.outfit]) l.outfit = DEFAULT_LOOK.outfit;
            if (!OUTFIT_COLORS[l.color]) l.color = DEFAULT_LOOK.color;
            if (!BODIES[l.who]) l.who = DEFAULT_LOOK.who;
            if (!LUMI.lang.LANGS[l.lang]) l.lang = DEFAULT_LOOK.lang;
            return l;
        } catch (_) { return { ...DEFAULT_LOOK }; }
    })();

    // частота событий (раз в минуту), меню «События»
    const RATE_STEPS = [0, 0.1, 0.2, 1 / 3, 0.5, 1, 2, 3, 5];
    let rates = (() => {
        const d = { steal: Number(MASCOT_STEALS_PER_MINUTE) || 0, paint: Number(MASCOT_PAINTS_PER_MINUTE) || 0 };
        try {
            const s = JSON.parse(store.get('rates') || '{}');
            for (const k in d) if (typeof s[k] === 'number' && s[k] >= 0) d[k] = s[k];
        } catch (_) { }
        return d;
    })();
    // подпись частоты на выбранном языке (правила — в src/lang.js)
    function rateLabel(r) {
        const f = ui('rate');
        return f ? f(r) : String(r);
    }

    function applyLook(save) {
        M = BODIES[look.who];
        HEAD_TOP = FOOT - M.h;
        const hc = HAIR_COLORS[look.hair].hsl;
        if (hc) {
            const [h, s, l] = hc;
            PAL.B = toHex(hsl(h, s, l));
            PAL.b = toHex(hsl(h, s * 0.95, l * 0.72));
            PAL.h = toHex(hsl(h, Math.min(1, s + 0.1), Math.min(0.94, l + 0.2)));
        }
        const c = OUTFIT_COLORS[look.color], dk = shade(c, 0.72);
        Object.assign(PAL, {
            sailor: { W: '#fbfbff', w: '#cfd6ea', L: c, N: c, n: dk, R: '#ff4d6d' },
            hoodie: { W: c, w: dk, L: dk, N: '#2f3346', n: '#22252f', R: '#ffffff' },
            dress: { W: c, w: dk, L: '#ffffff', N: c, n: dk, R: '#ffd23f' },
            sweater: { W: c, w: dk, L: '#fbfbff', N: '#3a3f55', n: '#2a2e40', R: '#ff4d6d' }
        }[look.outfit]);
        for (const k in PAL) HEX[k] = toRgb(PAL[k]);
        // у Люми и Лии свои голоса (src/audio.js → VOICES)
        if (LUMI.audio && LUMI.audio.setVoice) LUMI.audio.setVoice(look.who);
        if (save) store.set('look', JSON.stringify(look));
    }
    applyLook(false);

    // ---------- пиксельный буфер ----------
    let g;
    function clear() { g = []; for (let y = 0; y < H; y++) g.push(new Array(W).fill(0)); }
    function px(x, y, c) {
        x = Math.round(x); y = Math.round(y);
        if (x >= 1 && x < W - 1 && y >= 1 && y < H - 1) g[y][x] = c;
    }
    function disk(x, y, r, c) {
        const r2 = r * r + 0.25;
        for (let yy = Math.floor(y - r); yy <= Math.ceil(y + r); yy++)
            for (let xx = Math.floor(x - r); xx <= Math.ceil(x + r); xx++)
                if ((xx - x) ** 2 + (yy - y) ** 2 <= r2) px(xx, yy, c);
    }
    function line(x0, y0, x1, y1, c, thick) {
        const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2));
        for (let i = 0; i <= n; i++) {
            const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
            px(x, y, c); if (thick) px(x + 1, y, c);
        }
    }
    function rect(x0, y0, x1, y1, c) {
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) px(x, y, c);
    }
    function outline() {
        const o = g.map(r => r.slice());
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
            if (g[y][x]) continue;
            if ((g[y - 1] && g[y - 1][x]) || (g[y + 1] && g[y + 1][x]) || g[y][x - 1] || g[y][x + 1]) o[y][x] = 'K';
        }
        g = o;
    }

    // ---------- части тела (смотрит вправо, «назад» = -x) ----------
    function hairDir(p) {
        const m = Math.hypot(p.hairX, p.hairY) || 1;
        return [p.hairX / m, p.hairY / m];
    }

    // Прядь: от корня идёт в начальном направлении и плавно поворачивает
    // по «потоку» (гравитация + встречный воздух), с бегущей волной.
    function strand(x, y, L, p, start, lag) {
        L = Math.round(L * M.hair);          // у взрослой волосы длиннее
        const [tx, ty] = hairDir(p);
        const pts = [];
        let dx = 0, dy = 1;
        for (let i = 0; i < L; i++) {
            const t = i / L, k = Math.min(1, t * (lag || 1.6));
            dx = start[0] * (1 - k) + tx * k; dy = start[1] * (1 - k) + ty * k;
            const m = Math.hypot(dx, dy) || 1; dx /= m; dy /= m;
            const wv = Math.sin(p.T * 5 - i * 0.45) * p.wave * t;
            x += dx - dy * wv * 0.35;
            y += dy + dx * wv * 0.35;
            pts.push([x, y, t]);
        }
        return { pts, dx, dy };
    }

    function tips(ex, ey, dx, dy, p, spec) {
        spec.forEach(([side, len], j) => {
            let sx = ex + (-dy) * side, sy = ey + dx * side;
            for (let i = 0; i < len; i++) {
                const wv = Math.sin(p.T * 7 - i * 0.8 + j * 2) * p.wave * 0.5;
                sx += dx + (-dy) * wv * 0.4; sy += dy + dx * wv * 0.4;
                disk(sx, sy, i < len - 2 ? 0.8 : 0.4, 'B');
            }
        });
    }

    // задняя часть волос — по выбранной причёске
    function backHair(x, y, p) {
        const style = look.style;
        if (style === 'long') {
            const { pts, dx, dy } = strand(x, y, 24, p, [-0.15, 1]);
            const rad = t => t < 0.75 ? 4.6 - 2.4 * t : 2.8 - (t - 0.75) * 6;
            pts.forEach(([a, b, t]) => disk(a, b, Math.max(0.7, rad(t)), 'B'));
            pts.forEach(([a, b, t]) => t > 0.12 && t < 0.9 && disk(a - 0.9, b, Math.max(0.5, rad(t) * 0.35), 'b'));
            const [ex, ey] = pts[pts.length - 3];
            tips(ex, ey, dx, dy, p, [[-1.4, 5], [0, 7], [1.4, 4]]);
        } else if (style === 'bob') {
            const { pts, dx, dy } = strand(x, y, 8, p, [-0.1, 1], 0.8);
            pts.forEach(([a, b, t]) => disk(a, b, 5.2 - t * 1.4, 'B'));
            pts.forEach(([a, b, t]) => t > 0.2 && disk(a - 1, b, 1.3, 'b'));
            const [ex, ey] = pts[pts.length - 1];
            tips(ex, ey, dx, dy, p, [[-2.5, 2], [-0.8, 3], [1, 2], [2.6, 2]]);
        } else if (style === 'ponytail') {
            disk(x + 1, y + 3, 4.6, 'B');                       // затылок
            const ax = x - 1, ay = y - 3;                        // высокий хвост
            const { pts, dx, dy } = strand(ax, ay, 17, p, [-0.85, 0.2], 1.3);
            pts.forEach(([a, b, t]) => disk(a, b, Math.max(0.7, 2.9 - t * 2), 'B'));
            pts.forEach(([a, b, t]) => t > 0.15 && t < 0.85 && disk(a, b + 0.6, 0.6, 'b'));
            const [ex, ey] = pts[pts.length - 2];
            tips(ex, ey, dx, dy, p, [[-0.8, 3], [0.8, 4]]);
            disk(ax, ay, 1.4, 'R');                              // резинка
        } else if (style === 'buns') {
            disk(x + 1, y + 3, 4.8, 'B');
            const { pts } = strand(x, y + 2, 6, p, [-0.1, 1], 0.6);
            pts.forEach(([a, b, t]) => disk(a, b, 4.4 - t * 1.6, 'B'));
        } else if (style === 'braid') {
            disk(x + 1, y + 3, 4.6, 'B');
            const { pts, dx, dy } = strand(x - 1, y + 5, 19, p, [-0.3, 1], 1.2);
            pts.forEach(([a, b, t], i) => {
                disk(a, b, 2.1 - t * 0.6, 'B');
                if (i % 3 === 1) { disk(a - dy * 0.9, b + dx * 0.9, 0.9, 'b'); }   // плетение
                if (i % 3 === 2) { disk(a + dy * 0.9, b - dx * 0.9, 0.9, 'h'); }
            });
            const [ex, ey] = pts[pts.length - 1];
            disk(ex, ey, 1.2, 'R');                              // бантик
            tips(ex, ey, dx, dy, p, [[-0.7, 3], [0.7, 3]]);
        }
    }

    // пучки и прочее, что рисуется поверх головы
    function frontHair(uy, p) {
        if (look.style === 'buns') {
            const bob = Math.sin(p.T * 6) * 0.3 * p.wave;
            [[CX - 4, uy + 0.5], [CX + 2, uy - 0.5]].forEach(([bx, by]) => {
                disk(bx, by + bob, 2.9, 'B');
                px(bx - 1, by - 1 + bob, 'h'); px(bx, by - 2 + bob, 'h');
                px(bx + 1, by + 1 + bob, 'b');
            });
        }
    }

    function sideLock(hx, hy, p) {
        const [tx, ty] = hairDir(p);
        const n = { long: 9, ponytail: 6, bob: 7, buns: 6, braid: 7 }[look.style] || 9;
        for (let i = 0; i < n; i++) {
            const t = i / (n - 1);
            const wv = Math.sin(p.T * 6 - i * 0.6) * p.wave * 0.8 * t;
            disk(hx - 1 + (tx + 0.1) * i * 0.7 + wv, hy + 5 + ty * i * 0.95, 1.1 - t * 0.4, 'B');
        }
    }

    function head(uy, p) {
        const hx = CX, hy = uy + 6;
        disk(hx, hy, 6, 'B');
        for (let y = hy - 1; y <= hy + 6; y++)
            for (let x = hx - 1; x <= hx + 6; x++)
                if ((x - (hx + 1.5)) ** 2 / 22 + (y - (hy + 2)) ** 2 / 20 <= 1) px(x, y, 'S');
        // Нижняя часть лица: эллипс скашивал её назад. Выдвигаем вперёд только низ (у рта
        // и подбородок) на 1 пиксель — без выступа у глаз (читался как нос) и без «кончика» под лицом.
        const jaw = [[5, 5], [6, 4]];                              // [смещение по y, передний край по x]
        jaw.forEach(([dy, front]) => { for (let x = hx; x <= hx + front; x++) px(x, hy + dy, 'S'); });
        // под подбородком (особенно у взрослой с длинной шеей) оставалась щель, и контур рисовал
        // в ней чёрную черточку — заливаем её тенью кожи, ничего уже нарисованного не трогая
        for (let x = hx; x <= hx + 3; x++) if (g[hy + 7] && !g[hy + 7][x]) px(x, hy + 7, 'q');
        // чёлка
        [[0, -1], [1, -1], [2, -1], [3, -1], [4, -1], [5, -1], [5, 0], [1, 0], [3, 0], [0, 1], [-1, 1], [-1, 2]]
            .forEach(([a, b]) => px(hx + a, hy + b, 'B'));
        [[-3, -4], [-2, -4], [-1, -5], [0, -5], [1, -5]].forEach(([a, b]) => px(hx + a, hy + b, 'h'));
        // заколка-звёздочка
        const sx = hx - 3, sy = hy - 3;
        [[0, -1], [-1, 0], [0, 0], [1, 0], [0, 1]].forEach(([a, b]) => px(sx + a, sy + b, 'Y'));
        // глаза
        const ey = hy + 2;
        [hx + 1, hx + 4].forEach(x => {
            if (p.eyes === 'closed') { px(x, ey + 1, 'K'); px(x + 1, ey + 1, 'K'); }
            else if (p.eyes === 'happy') { px(x, ey + 1, 'K'); px(x + 1, ey, 'K'); }
            else if (p.eyes === 'down') { px(x, ey + 1, 'K'); px(x, ey + 2, 'E'); }
            else if (p.eyes === 'wide') { px(x, ey - 1, 'K'); px(x, ey, 'E'); px(x, ey + 1, 'E'); px(x, ey + 2, 'E'); }
            else if (M.adult) { px(x, ey + 1, 'K'); px(x + 1, ey, 'K'); px(x, ey + 2, 'E'); }   // взрослые: уже, с ресничкой
            else { px(x, ey, 'K'); px(x, ey + 1, 'E'); px(x, ey + 2, 'E'); }
        });
        px(hx, hy + 4, 'C'); px(hx + 6, hy + 4, 'C');
        if (p.blush) { px(hx - 1, hy + 4, 'C'); px(hx + 5, hy + 4, 'C'); px(hx + 1, hy + 4, 'C'); }
        if (p.mouth === 'open') { px(hx + 3, hy + 5, 'm'); px(hx + 4, hy + 5, 'm'); }
        else if (p.mouth === 'o') px(hx + 3, hy + 5, 'm');   // «о» — мягкий розовый, не чёрная точка
        else if (M.adult) { px(hx + 3, hy + 5, 's'); px(hx + 4, hy + 5, 's'); }   // губы чуть шире
        else px(hx + 3, hy + 5, 's');
    }

    function torso(uy, oy) {
        const t0 = uy + M.top, waist = oy + M.waist;              // верх кофты и талия
        for (let y = uy + 12; y < t0; y++) { px(CX, y, 'S'); px(CX + 1, y, 'S'); }   // шея
        const o = look.outfit;
        const bottom = o === 'hoodie' ? waist + 1 : waist;
        rect(CX - 3, t0, CX + 3, bottom, 'W');
        for (let y = t0 + 1; y <= bottom; y++) px(CX - 3, y, 'w');
        if (M.adult) { px(CX + 3, waist - 3, 'w'); px(CX - 3, waist - 3, 'w'); }   // намёк на талию у взрослой
        if (o === 'sailor') {
            rect(CX - 4, t0, CX + 3, t0, 'L');
            rect(CX - 4, t0 + 1, CX - 1, t0 + 2, 'L');
            px(CX - 3, t0 + 1, 'P');
            px(CX + 1, t0 + 1, 'S');
            px(CX, t0 + 2, 'R'); px(CX + 1, t0 + 2, 'R'); px(CX + 2, t0 + 2, 'R'); px(CX + 1, t0 + 3, 'R');
        } else if (o === 'hoodie') {
            disk(CX - 3, t0, 2.2, 'w');                              // капюшон за спиной
            px(CX + 1, t0 + 1, 'R'); px(CX + 1, t0 + 2, 'R');        // шнурки
            px(CX + 2, t0 + 1, 'R'); px(CX + 2, t0 + 3, 'R');
            rect(CX - 1, waist - 1, CX + 2, waist - 1, 'w');         // карман
            rect(CX - 3, bottom, CX + 3, bottom, 'w');               // резинка низа
        } else if (o === 'dress') {
            rect(CX - 3, t0, CX + 2, t0, 'L');                       // белый воротничок
            px(CX - 2, t0 + 1, 'L'); px(CX + 2, t0 + 1, 'L');
            px(CX, t0 + 2, 'R'); px(CX + 1, t0 + 2, 'R');
            rect(CX - 3, waist, CX + 3, waist, 'w');                 // пояс
        } else if (o === 'sweater') {
            for (let y = t0; y <= waist; y++) { px(CX + 1, y, 'L'); px(CX + 2, y, 'L'); }   // блузка в вырезе
            px(CX + 1, t0, 'R'); px(CX + 2, t0, 'R');
            px(CX, t0 + 3, 'w'); px(CX, t0 + 5, 'w');                // пуговки
            rect(CX - 3, waist, CX + 3, waist, 'w');
        }
    }

    // Юбка из отдельных складок. Направление (sk.dx, sk.dy) — пружина, которая тянется
    // за гравитацией и встречным потоком воздуха в системе координат спрайта;
    // sk.f — насколько раскрыт «колокол». Вниз головой юбка честно опрокидывается.
    function skirt(oy, p) {
        const top = oy + M.waist, sk = p.sk || { dx: 0, dy: 1, f: 0 };
        const m = Math.hypot(sk.dx, sk.dy) || 1;
        const dx = sk.dx / m, dy = sk.dy / m;
        const f = Math.max(0, Math.min(1.2, sk.f));
        // inv — насколько юбка опрокинута (0 — висит вниз, 1 — полностью вверх, к голове)
        const inv = Math.max(0, -dy);
        const len0 = (look.outfit === 'hoodie' ? M.skirt - 0.8 : M.skirt) * (1 + inv * 0.2);
        const N = 17 + Math.round(f * 8 + inv * 8);            // больше складок, чтобы раскрытый колокол был без дыр
        // «вбок» для складок всегда наружу от середины тела: раньше при перевороте знак менялся,
        // складки сходились к центру и юбка схлопывалась в тонкую полоску
        const sgn = dy < -0.05 ? -1 : 1;
        const perpX = dy * sgn, perpY = -dx * sgn;
        for (let xx = CX - 4; xx <= CX + 4; xx++) px(xx, top, 'n');
        for (let i = 0; i < N; i++) {
            const u = i / (N - 1) * 2 - 1;
            // перевёрнутая ткань раскрывается зонтиком и накрывает корпус
            const spread = 0.3 + f * 1.15 + inv * 0.55;
            let ddx = dx + perpX * u * spread, ddy = dy + perpY * u * spread;
            const mm = Math.hypot(ddx, ddy) || 1; ddx /= mm; ddy /= mm;
            // каждая складка колышется со своей фазой, сильнее — когда юбка раскрыта
            const L = len0 + Math.sin(p.T * (7 + f * 12) + i * 1.3) * (0.2 + f * 0.9) - Math.abs(u) * 0.35 * (1 - f) * (1 - inv);
            const steps = Math.ceil(L * 2);
            const bx = CX + 0.5 + u * 4;
            for (let s = 0; s <= steps; s++) {
                const t = s / steps * L;
                const col = (t > L - 1.3 && t < L - 0.4) ? 'P' : (i % 3 === 0 ? 'n' : 'N');
                const X = bx + ddx * t, Y = top + ddy * t;
                px(X, Y, col);
                if (t > 1.5) px(X + perpX * u * 0.6, Y + perpY * u * 0.6, col);   // уплотняем веер к подолу
            }
        }
    }

    // спортивные шортики — видны, только когда юбку задирает ветром или Люми вниз головой
    function shorts(oy) {
        rect(CX - 3, oy + M.sTop, CX + 3, oy + M.hip, 'O');
    }

    function leg(hx, hy, kx, ky, fx, fy) {
        line(hx, hy, kx, ky, 'S', true);
        line(kx, ky, fx, fy, 'S', true);
        line(kx + (fx - kx) * 0.4, ky + (fy - ky) * 0.4, fx, fy, 'W', true);
        px(fx, fy + 1, 'D'); px(fx + 1, fy + 1, 'D'); px(fx + 2, fy + 1, 'D');
    }

    function legs(oy, p) {
        const hy = oy + M.hip, kn = oy + M.knee, ft = oy + M.foot, B = CX - 2, F = CX + 1;
        const k = M.adult ? 1.35 : 1;          // у взрослой шаг шире
        switch (p.legs) {
            case 'walk': {
                const a = Math.sin(p.phase) * 2.5 * k;
                const lb = Math.max(0, -Math.cos(p.phase)), lf = Math.max(0, Math.cos(p.phase));
                leg(B, hy, B - a * 0.4, kn, B - a, ft - lb);
                leg(F, hy, F + a * 0.4, kn, F + a, ft - lf);
                break;
            }
            case 'tuck':
                leg(B, hy, CX + 1 * k, hy + 2 * k, CX - 3, hy + 4 * k);
                leg(F, hy, CX + 3 * k, hy + 2 * k, CX, hy + 5 * k);
                break;
            case 'fall':
                leg(B, hy, B - 0.5, kn, CX - 4, ft);
                leg(F, hy, F + 1, kn, CX + 3, ft - 1);
                break;
            case 'sit': {
                const s = p.swing || 0;
                leg(B, oy + M.sitHip, CX + 3 * k, oy + M.sitKnee, CX + 3 * k - s, oy + M.sitFoot);
                leg(F, oy + M.sitHip, CX + 5 * k, oy + M.sitKnee, CX + 5 * k + s, oy + M.sitFoot);
                break;
            }
            default:
                leg(B, hy, B, kn, B, ft);
                leg(F, hy, F, kn, F, ft);
        }
    }

    const HAND = {
        down: [1, 5], out: [5, 1], up: [3, -6], wave1: [3, -6], wave2: [5, -3],
        book: [4, 3], mic: [3, -2], hip: [2, 3], back: [-2, 4], cheek: [3, -3], roller: [6, 1],
        // [кисть x, y, локоть x, y]: локоть в сторону, чтобы рука не шла по лицу, кисть — на макушке
        head: [3, -11, 7, -4]
    };
    function arm(sx, sy, kind, side, p) {
        // 'paint' / 'paintB' — обе кисти держат валик, высота кистей плавно меняется (p.rollY)
        const spec = kind === 'paint' ? [4, p.rollY || 0]
            : kind === 'paintB' ? [-2, (p.rollY || 0) + 1]
                : (HAND[kind] || HAND.down);
        let [hx, hy] = spec;
        // у взрослой руки длиннее (кроме поз, где кисть привязана к голове)
        if (M.arm !== 1 && kind !== 'head' && kind !== 'cheek' && kind !== 'mic') { hx *= M.arm; hy *= M.arm; }
        if (kind === 'head' || kind === 'cheek' || kind === 'mic') hy -= (M.sh - 14);
        hx *= side;
        if (kind === 'down') hx += (p.armSwing || 0) * side;
        const ex = sx + hx, ey = sy + hy;
        if (spec.length === 4) {
            // согнутая рука: плечо → локоть (рукав) → кисть
            const lx = sx + spec[2] * side, ly = sy + spec[3] - (M.sh - 14) * 0.5;
            line(sx, sy, lx, ly, 'W');
            line(lx, ly, ex, ey, 'S');
            disk(ex, ey, 0.9, 'S');
            return [ex, ey];
        }
        const mx = sx + hx * 0.4, my = sy + hy * 0.4;
        line(sx, sy, mx, my, 'W');
        line(mx, my, ex, ey, 'S');
        px(ex, ey, 'S');
        return [ex, ey];
    }

    function draw(p) {
        clear();
        rollerTip = null;
        const oy = HEAD_TOP + (p.sitDrop ? M.sit : 0);
        const uy = oy + (p.bob || 0);
        backHair(CX - 3, uy + 5, p);
        arm(CX - 2, uy + M.sh, p.armB, -1, p);
        legs(oy, p);
        shorts(oy);
        // опрокинутая юбка ложится поверх корпуса, обычная — под ним
        const flipped = p.sk && p.sk.dy < -0.15;
        if (!flipped) skirt(oy, p);
        torso(uy, oy);
        if (flipped) skirt(oy, p);
        head(uy, p);
        frontHair(uy, p);
        sideLock(CX, uy + 6, p);
        const [hx, hy] = arm(CX + 2, uy + M.sh, p.armF, 1, p);
        if (p.prop === 'book') {
            const b0 = hy - 2;
            rect(CX + 3, b0, CX + 8, b0 + 3, 'P');
            for (let y = b0; y <= b0 + 3; y++) px(CX + 5, y, 'L');
            rect(CX + 3, b0 + 3, CX + 8, b0 + 3, 'L');
            px(hx, hy, 'S');
        } else if (p.prop === 'mic') {
            px(hx, hy - 1, 'w'); px(hx + 1, hy - 1, 'w'); px(hx, hy - 2, 'K');
        } else if (p.prop === 'roller') {
            // малярный валик: ручка от кистей вверх-вперёд, поперёк — меховой цилиндр в краске
            const hxr = Math.round(hx), hyr = Math.round(hy);
            line(hxr, hyr, hxr + 3, hyr - 4, 'G');
            rect(hxr + 1, hyr - 6, hxr + 9, hyr - 5, 'Z');
            rect(hxr + 1, hyr - 4, hxr + 9, hyr - 4, 'z');
            px(hxr + 3, hyr - 6, 'P'); px(hxr + 7, hyr - 6, 'P');   // блики ворса
            px(hxr, hyr, 'S');
            rollerTip = { c: hxr + 5, r: hyr - 5, w: 9 };
        }
        outline();
    }

    // ---------- DOM / состояние ----------
    let host, layer, canvas, ctx, bubble, hit, S = 3, timeScale = 1;
    // всё, что надо снять в Lumi.destroy(): таймеры и подписки на window/document
    const timers = [], offs = [];
    let alive = true;
    const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); offs.push(() => t.removeEventListener(ev, fn, o)); };
    let x = 40, y = 0, dir = 1, platform = 0, vx = 0, vy = 0;
    let state = 'idle', timer = 1.5, animT = 0, fxT = 0, T = 0;
    let jump = null, walkTarget = 0, walkSpeed = 55, pose = {};
    let sqx = 1, sqy = 1, bubbleTimer = 0, lastTime = 0, ready = false, flipT = 0;
    // кинетика: скорость с разгоном, фаза шага по пройденному пути, наклон корпуса,
    // пружины для сжатия/растяжения и для юбки
    let curSpeed = 0, walkPhase = 0, lean = 0, leanT = 0, spinRot = 0;
    let lastEdge = { pi: -1, top: 0 }, homeJump = null;   // для прыжка «домой» вместо телепорта
    let sqVx = 0, sqVy = 0;
    const skD = { x: 0, y: 1 }, skV = { x: 0, y: 0 };
    let skF = 0, skFv = 0;
    // курсор: Люми замечает его и поворачивается
    let cursor = { x: -1e4, y: -1e4, t: -10 }, hover = false, lastHello = -30, lastClick = -1;
    const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Начало координат слоя маскота. Слой закреплён по окну (position: fixed, overflow: hidden),
    // поэтому всё, что вылезает за экран, обрезается и не создаёт полосу прокрутки.
    const origin = () => layer.getBoundingClientRect();
    const rnd = a => a[Math.floor(Math.random() * a.length)];
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

    // Платформы: 0…n-1 — верхние края элементов из настройки platforms (первый видимый элемент
    // по каждому селектору), последняя — «пол»: низ окна (если floor включён).
    const PLAT_SEL = CFG.platforms;
    const FLOOR = CFG.floor ? PLAT_SEL.length : -2;
    const PIDS = Array.from({ length: PLAT_SEL.length + (CFG.floor ? 1 : 0) }, (_, i) => i);
    // за кадр положение краёв не меняется — считаем их один раз (querySelectorAll и замер раскладки дорогие)
    let platFrame = 0, platCacheFrame = -1, platCache = [];
    function rawPlatform(i) {
        if (platCacheFrame !== platFrame) { platCacheFrame = platFrame; platCache = []; }
        if (!(i in platCache)) platCache[i] = measurePlatform(i);
        return platCache[i];
    }
    function measurePlatform(i) {
        if (i === FLOOR) {
            // пол — низ окна; справа не заходит под кнопки виджета
            const btns = (MASCOT_SOUND_ON ? 1 : 0) + (MASCOT_CUSTOMIZE ? 1 : 0) + (MASCOT_TOGGLE ? 1 : 0);
            const right = innerWidth - (btns ? 15 + btns * 48 + 12 : 8);
            return { left: 8, right: Math.max(8 + 140, right), top: innerHeight - 4, floor: true };
        }
        const sel = PLAT_SEL[i];
        if (!sel) return null;
        let r = null;
        try {
            for (const el of document.querySelectorAll(sel)) {
                if (host && host.contains(el)) continue;
                const b = el.getBoundingClientRect();
                if (b.width >= 60 && b.height > 0) { r = b; break; }
            }
        } catch (_) { return null; }                             // неверный селектор в настройках
        if (!r) return null;
        const c = origin(), pad = 18;
        return { left: r.left - c.left + pad, right: r.right - c.left - pad, top: r.top - c.top };
    }
    // Хватает ли над краем места, чтобы голова не уходила за верх окна
    // (слой привязан к окну, поэтому верх окна — это y = 0).
    const headroom = r => r.floor || r.top >= (M.h + 4) * S;
    function platformRect(i) {
        const r = rawPlatform(i);
        if (!r) return null;
        // есть пол: край, ушедший за экран (прокрутили) или прижатый к верху, недоступен — она уйдёт на другой
        if (FLOOR >= 0) return r.floor || (headroom(r) && r.top <= innerHeight - 8) ? r : null;
        if (headroom(r)) return r;
        // места мало: если на другом крае его хватает — этот считаем недоступным
        const other = PIDS.some(j => { if (j === i) return false; const o = rawPlatform(j); return o && headroom(o); });
        return other ? null : r;
    }
    const firstPlatform = () => PIDS.find(i => platformRect(i));

    // x — левый край холста; ноги в точке x + CX*S
    function clampX(r, v) {
        const min = r.left + 2 - CX * S;
        const max = Math.max(min, r.right - 2 - CX * S);
        return clamp(v, min, max);
    }

    function setScale() {
        S = window.innerWidth < 700 ? 2 : 3;
        canvas.style.width = W * S + 'px';
        canvas.style.height = H * S + 'px';
        canvas.style.transformOrigin = `${CX * S + S / 2}px ${FOOT * S}px`;
    }

    function init() {
        // Хост закреплён по окну поверх сайта; всё остальное — в его Shadow DOM, чтобы стили сайта
        // и виджета не смешивались.
        host = document.createElement('div');
        host.className = 'lumi-host';
        host.style.cssText = `position:fixed;inset:0;pointer-events:none;z-index:${CFG.zIndex};`;
        const root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
        const css = document.createElement('style');
        css.textContent = LUMI.css;
        root.appendChild(css);
        // курсор, пока её тащат или трут губкой, — для всей страницы (снаружи Shadow DOM)
        if (!document.getElementById('lumi-page-css')) {
            const pcss = document.createElement('style');
            pcss.id = 'lumi-page-css';
            pcss.textContent = 'body.lumi-dragging,body.lumi-dragging *{cursor:grabbing!important;user-select:none!important;-webkit-user-select:none!important}'
                + 'body.lumi-wiping,body.lumi-wiping *{cursor:none!important;user-select:none!important;-webkit-user-select:none!important}';
            document.head.appendChild(pcss);
        }
        layer = document.createElement('div');
        layer.className = 'lumi-layer';
        layer.setAttribute('aria-hidden', 'true');
        canvas = document.createElement('canvas');
        canvas.className = 'lumi-sprite';
        canvas.width = W; canvas.height = H;
        canvas.title = 'Люми';
        ctx = canvas.getContext('2d');
        bubble = document.createElement('div');
        bubble.className = 'lumi-bubble';
        hit = document.createElement('div');
        hit.className = 'lumi-hit';
        hit.title = 'Люми';
        layer.appendChild(bubble);
        layer.appendChild(canvas);
        layer.appendChild(hit);
        root.appendChild(layer);
        document.body.appendChild(host);
        setScale();
        // клик = «стукнуть»; если потянуть — схватить за голову (верх) или за ножку (низ)
        hit.addEventListener('pointerdown', e => {
            if (e.button !== 0) return;
            e.preventDefault();
            const hr = hit.getBoundingClientRect();
            const part = (e.clientY - hr.top) / hr.height < 0.5 ? 'head' : 'foot';
            press = { x0: e.clientX, y0: e.clientY, part, dragging: false };
            mouse = toLayer(e);
            try { hit.setPointerCapture(e.pointerId); } catch (_) { }
        });
        hit.addEventListener('pointermove', e => {
            if (!press) return;
            mouse = toLayer(e);
            if (!press.dragging && Math.hypot(e.clientX - press.x0, e.clientY - press.y0) > 6) {
                press.dragging = true;
                startDrag(press.part);
            }
        });
        const up = () => {
            if (!press) return;
            const pr = press; press = null;
            if (pr.dragging) releaseDrag();
            else if (T - lastClick < 0.35 && !heist && !rag && !paintJob) { lastClick = -1; doFlip(true); }   // двойной клик — сальто
            else { lastClick = T; onPoke(); }
        };
        hit.addEventListener('pointerup', up);
        hit.addEventListener('pointercancel', up);
        // наведение: смущается и хихикает
        hit.addEventListener('pointerenter', () => {
            hover = true;
            if (!heist && !rag && !paintJob && state !== 'jump' && T - lastHello > 8) {
                lastHello = T;
                sayL('hover', 1.2);
            }
        });
        hit.addEventListener('pointerleave', () => { hover = false; });
        // курсор по странице: Люми замечает его и поворачивается
        on(window, 'pointermove', e => { const l = toLayer(e); cursor = { x: l.x, y: l.y, t: T }; }, { passive: true });
        on(window, 'resize', setScale);
        // разметка без кода: клик по элементу с data-lumi="right" / "wrong" — она радуется или грустит
        on(document, 'click', e => {
            const el = e.target && e.target.closest && e.target.closest('[data-lumi]');
            if (!el) return;
            const v = el.getAttribute('data-lumi');
            if (v === 'right') reactRight(); else if (v === 'wrong') reactWrong();
        });

        // кнопка звука
        if (LUMI.audio && MASCOT_SOUND_ON) {
            const mute = document.createElement('button');
            mute.className = 'lumi-mute lumi-pxbtn';
            const ic = iconCanvas('soundOn');
            mute.appendChild(ic);
            const paint = () => {
                paintIcon(ic, AUD.isMuted() ? 'soundOff' : 'soundOn');
                mute.title = ui(AUD.isMuted() ? 'soundOn' : 'soundOff')(shortName());
            };
            updateMuteTitle = paint;
            paint();
            mute.addEventListener('click', () => { AUD.setMuted(!AUD.isMuted()); paint(); if (!AUD.isMuted()) SFX.pop(); });
            layer.appendChild(mute);
        }
        if (MASCOT_CUSTOMIZE) buildStyleMenu();
        if (MASCOT_TOGGLE) {
            portalBtn = document.createElement('button');
            portalBtn.className = 'lumi-portal-btn lumi-pxbtn';
            // маленький пиксельный портал на кнопке крутится сам (10 кадров в секунду, даже когда маскот выключен)
            const mini = document.createElement('canvas');
            mini.width = 12; mini.height = 16; mini.className = 'lumi-icon';
            mini.style.width = '24px'; mini.style.height = '32px';
            portalBtn.appendChild(mini);
            const mctx = mini.getContext('2d');
            let mt = 0;
            timers.push(setInterval(() => { if (!document.hidden) { mt += 0.1; drawPortalPixels(mctx, 12, 16, mt, 1); } }, 100));
            drawPortalPixels(mctx, 12, 16, 0, 1);
            portalBtn.addEventListener('click', () => { if (enabled) dismiss(); else summon(); });
            layer.appendChild(portalBtn);
        } else enabled = true;
        spriteVisible = enabled;
        syncUI();
        updateTitles();
        ready = true;
        requestAnimationFrame(loop);
    }

    // ---------- пиксельные иконки кнопок (16×16, рисуются на холсте) ----------
    const ICON_PAL = {
        K: '#1a1433', W: '#f4f1ff', G: '#a9a3c9', L: '#7fd8ff', l: '#3aa6e0', R: '#ff4d6d',
        Y: '#ffd23f', P: '#ff6fb5', B: '#4f8cff', N: '#59d18a', T: '#d9a066', t: '#a8713f',
        y: '#e0a52c', n: '#2f9e62', h: '#fff1a8'
    };
    const ICONS = {
        // ведро: Z/z — цвет краски, подставляется при отрисовке
        bucket: [
            '................',
            '....KKKKKKKK....',
            '...K........K...',
            '..K..........K..',
            '.KKKKKKKKKKKKKK.',
            '.KZZZZZZZZZZZZK.',
            '.KKzZZZZZZZZzKK.',
            '.KWWGGZZGGGGGGK.',
            '.KWGGGZZGGGGGGK.',
            '..KWGGGZGGGGGK..',
            '..KWGGGZGGGGGK..',
            '..KWGGGGGGGGGK..',
            '...KWGGGGGGGK...',
            '...KKKKKKKKKK...',
            '................',
            '................'
        ],
        sponge: [
            '................',
            '................',
            '................',
            '.KKKKKKKKKKKKKK.',
            '.KNNNNNNNNNNNNK.',
            '.KNnNNNnNNNnNNK.',
            '.KKKKKKKKKKKKKK.',
            '.KhhhhYYYYYYYYK.',
            '.KYYyYYYYYyYYYK.',
            '.KYYYYYyYYYYYYK.',
            '.KYyYYYYYYYyYYK.',
            '.KYYYYyYYYYYYyK.',
            '.KyyyyyyyyyyyyK.',
            '.KKKKKKKKKKKKKK.',
            '................',
            '................'
        ],
        soundOn: [
            '................',
            '.......K........',
            '......KWK...L...',
            '.....KWWK....L..',
            '.KKKKWWWK.L...L.',
            '.KWWWWWWK..L..L.',
            '.KWGWWWWK..L...L',
            '.KWGWWWWK..L...L',
            '.KWGWWWWK..L...L',
            '.KWWWWWWK..L..L.',
            '.KKKKWWWK.L...L.',
            '.....KWWK....L..',
            '......KWK...L...',
            '.......K........',
            '................',
            '................'
        ],
        soundOff: [
            '................',
            '.......K........',
            '......KWK.......',
            '.....KWWK.......',
            '.KKKKWWWK.R...R.',
            '.KWWWWWWK..R.R..',
            '.KWGWWWWK...R...',
            '.KWGWWWWK..R.R..',
            '.KWGWWWWK.R...R.',
            '.KWWWWWWK.......',
            '.KKKKWWWK.......',
            '.....KWWK.......',
            '......KWK.......',
            '.......K........',
            '................',
            '................'
        ],
        palette: [
            '................',
            '.....KKKKKK.....',
            '...KKTTTTTTKK...',
            '..KTTRRTTTBBTK..',
            '.KTTTRRTTTBBTTK.',
            '.KTYYTTTTTTTTTK.',
            'KTTYYTTTTTTNNTTK',
            'KTTTTTTKKTTNNTTK',
            'KTTTTTK..KTTTTTK',
            'KTPPTTK..KTTTTK.',
            '.KPPTTTK..KTTK..',
            '.KTTTTTTKKTTK...',
            '..KtTTTTTTTK....',
            '...KKttttKK.....',
            '.....KKKK.......',
            '................'
        ]
    };
    function iconCanvas(name, px2) {
        const cv = document.createElement('canvas');
        cv.width = 16; cv.height = 16;
        cv.className = 'lumi-icon';
        cv.style.width = cv.style.height = 16 * (px2 || 2) + 'px';
        paintIcon(cv, name);
        return cv;
    }
    function paintIcon(cv, name, over) {
        const c = cv.getContext('2d');
        c.clearRect(0, 0, 16, 16);
        ICONS[name].forEach((row, y) => {
            for (let x = 0; x < 16; x++) {
                const ch = row[x];
                if (!ch || ch === '.') continue;
                c.fillStyle = (over && over[ch]) || ICON_PAL[ch] || '#888';
                c.fillRect(x, y, 1, 1);
            }
        });
    }

    // ---------- пиксельный портал ----------
    // Овал: светлый край, закручивающийся розово-фиолетовый вихрь, тёмная сердцевина с искрами.
    // o — насколько раскрыт (0…1+, с пружинкой); t — время для вращения.
    const SWIRL = ['#ff5fd2', '#e04bff', '#b05cff', '#8a3dff', '#5d22c9', '#ff7ae0'];
    // pad > 1 — запас по краям холста: при открытии с пружинкой овал на миг больше обычного
    // и без запаса обрезался бы сверху и снизу
    function drawPortalPixels(c, w, h, t, o, pad) {
        c.clearRect(0, 0, w, h);
        if (o <= 0.01) return;
        pad = pad || 1;
        const cx = (w - 1) / 2, cy = (h - 1) / 2;
        const rx = Math.max(0.6, (w / 2 - 1.2) / pad * Math.min(1.15, o * 1.5 + 0.1));
        const ry = Math.max(0.6, Math.min(h / 2 - 1.2, (h / 2 - 1.2) / pad * o));
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
            const nx = (x - cx) / rx, ny = (y - cy) / ry, d = Math.hypot(nx, ny);
            if (d > 1.14) continue;
            let col;
            if (d > 1) col = '#1a1433';                                       // контур
            else if (d > 0.84) col = ((Math.floor(Math.atan2(ny, nx) * 3 - t * 6) % 2) + 2) % 2 ? '#ffd6f5' : '#ff7ae0';   // мерцающий край
            else if (d < 0.36) {                                              // сердцевина с искрами
                const h1 = Math.sin(x * 12.9898 + y * 78.233 + Math.floor(t * 7) * 3.1) * 43758.5;
                col = (h1 - Math.floor(h1)) < 0.06 ? '#ffe3fb' : (d < 0.2 ? '#14031f' : '#2e0b4f');
            } else {                                                          // вихрь
                const a = Math.atan2(ny, nx) / (Math.PI * 2);
                const k = Math.floor((a * 3 + d * 2.6 - t * 1.3) * SWIRL.length);
                col = SWIRL[((k % SWIRL.length) + SWIRL.length) % SWIRL.length];
            }
            c.fillStyle = col;
            c.fillRect(x, y, 1, 1);
        }
    }

    // ---------- портал: включение / выключение маскота ----------
    function syncUI() {
        layer.querySelectorAll('.lumi-mute, .lumi-style-btn').forEach(b => { b.style.display = enabled ? '' : 'none'; });
        const panel = layer.querySelector('.lumi-panel');
        if (panel && !enabled) panel.hidden = true;
        canvas.style.display = hit.style.display = bubble.style.display = spriteVisible ? '' : 'none';
        if (portalBtn) {
            portalBtn.classList.toggle('active', enabled);
            portalBtn.title = ui(enabled ? 'portalOut' : 'portalIn')(objName());
        }
    }

    // Большой пиксельный портал: свой холст в тех же «пикселях», что и спрайт (масштаб S).
    // Холст с запасом PAD: видимый овал прежнего размера (≈16×36), а перехлёст пружинки помещается.
    const PAD = 1.3, PW = 22, PH = 48;
    const portalVisuals = [];
    function makePortal(cx, groundY) {
        const el = document.createElement('canvas');
        el.className = 'lumi-portal';
        el.width = PW; el.height = PH;
        const w = PW * S, h = PH * S;
        el.style.width = w + 'px'; el.style.height = h + 'px';
        // низ видимого овала стоит на краю (чуть утоплен), центр холста = центр овала
        const ryVisible = (PH / 2 - 1.2) / PAD * S;
        const top = groundY + 3 * S - ryVisible - h / 2;
        el.style.left = (cx - w / 2) + 'px';
        el.style.top = top + 'px';
        layer.insertBefore(el, canvas);                        // за спрайтом
        const vis = { el, ctx: el.getContext('2d'), o: 0, v: 0, target: 1, cx, cy: top + h / 2, dead: false };
        portalVisuals.push(vis);
        SFX.portal(true);
        return vis;
    }
    function closePortal(vis) {
        vis.target = 0;
        SFX.portal(false);
    }
    // пружина раскрытия: открывается с перехлёстом, закрывается схлопываясь
    function updatePortalVisuals(dt) {
        for (let i = portalVisuals.length - 1; i >= 0; i--) {
            const p = portalVisuals[i];
            p.v += ((p.target - p.o) * 170 - p.v * 12) * dt;
            p.o = Math.max(0, p.o + p.v * dt);
            if (p.target === 0 && p.o < 0.03 && Math.abs(p.v) < 2) {
                p.el.remove(); p.dead = true; portalVisuals.splice(i, 1);
            }
        }
    }
    function drawPortalVisuals() {
        portalVisuals.forEach(p => drawPortalPixels(p.ctx, PW, PH, T, p.o, PAD));
    }

    // включить: портал открывается на краю, из него выпрыгивает Люми/Лия
    function summon() {
        if (portal) {
            // нажали, пока портал после ухода ещё схлопывается, — не игнорируем, а сразу зовём обратно
            if (portal.mode === 'in' && portal.gone) {
                const v = portal.vis; v.el.remove(); v.dead = true;
                portalVisuals.splice(portalVisuals.indexOf(v), 1);
                portal = null;
            }
            else return;
        }
        enabled = true;
        store.set('enabled', '1');
        platFrame++;                                            // пока она была выключена, края не замерялись
        const home = firstPlatform();
        const r = home != null ? platformRect(home) : null;
        if (!r) { spriteVisible = true; syncUI(); return; }
        platform = home;
        const cx = r.left + (r.right - r.left) * (0.2 + Math.random() * 0.6);
        dir = cx > (r.left + r.right) / 2 ? -1 : 1;           // выпрыгивает в сторону середины
        x = cx - CX * S; y = r.top;
        jump = null; rag = null; heist = null; homeJump = null;
        rot = 0; tRot = 0; spinRot = 0; lean = 0; leanT = 0;
        setState('idle', 99);
        spriteVisible = false; pscale = 0.15;
        portal = { mode: 'out', t: 0, vis: makePortal(cx, r.top), cx, out: false };
        nextStealAt = scheduleSteal(T + 20);                    // не крадёт сразу после появления
        nextPaintAt = schedulePaint(T + 20);
        syncUI();
    }

    // выключить: рядом открывается портал, она в него запрыгивает
    function dismiss() {
        if (portal) return;
        if (heist) { returnWord(); heist = null; AUD.music(null); }
        if (rag) { rag = null; press = null; document.body.classList.remove('lumi-dragging'); }
        paintJob = null; clearPaint();                          // краску, ведро и губку забирает с собой
        jump = null; homeJump = null; tRot = 0; rot = 0; spinRot = 0;
        enabled = false;
        store.set('enabled', '0');
        platFrame++;
        const r = platformRect(platform) || PIDS.map(platformRect).find(Boolean);
        if (!r || !spriteVisible) { spriteVisible = false; syncUI(); return; }
        y = r.top;
        const feet = x + CX * S, lo = r.left + 8 * S, hi = r.right - 8 * S;
        let cx = clamp(feet + dir * 22 * S, lo, hi);
        if (Math.abs(cx - feet) < 10 * S) cx = clamp(feet - dir * 22 * S, lo, hi);
        dir = cx > feet ? 1 : -1;                               // смотрит на портал
        portal = { mode: 'in', t: 0, vis: makePortal(cx, r.top), cx, jumped: false };
        setState('idle', 99);
        sayL('bye', 1.2);
        syncUI();                                               // кнопки звука и вида прячем сразу
    }

    function updatePortal(dt) {
        const pt = portal;
        pt.t += dt;
        if (pt.mode === 'out') {
            if (pt.t >= 0.45 && !pt.out) {
                pt.out = true; spriteVisible = true; syncUI();
                const r = platformRect(platform);
                const tx = r ? clampX(r, x + dir * 26 * S) : x;
                jumpTo(platform, tx, {
                    quiet: true, dur: 0.6, h: 34,
                    after: () => { setState('wave', 1.4); sayL('hello', 1.5); }
                });
                SFX.sparkle();
            }
            if (pt.out) pscale = Math.min(1, pscale + dt / 0.45);   // «вырастает» из центра портала
            if (pt.t > 1.4 && !pt.closing) { pt.closing = true; closePortal(pt.vis); }
            if (pt.closing && pt.vis.dead) { portal = null; pscale = 1; }
        } else {
            if (pt.t >= 0.45 && !pt.jumped) {
                pt.jumped = true;
                const vanish = () => { pt.gone = true; spriteVisible = false; pscale = 1; syncUI(); };
                if (!jumpTo(platform, pt.cx - CX * S, { quiet: true, dur: 0.55, h: 36, after: vanish })) vanish();
            }
            // в полёте уменьшается — «проваливается» в портал
            if (pt.jumped && jump && jump.phase === 'air') pscale = Math.max(0.05, 1 - Math.max(0, jump.t - 0.3) / 0.6);
            if (pt.gone && !pt.closing) { pt.closing = pt.t; closePortal(pt.vis); }
            if (pt.closing && pt.vis.dead) portal = null;
        }
    }

    // ---------- меню «Внешний вид» ----------
    // Кнопка 🎨 создаётся один раз; содержимое панели перестраивается при смене языка.
    let styleBtn = null, stylePanel = null;
    function buildStyleMenu() {
        styleBtn = document.createElement('button');
        styleBtn.className = 'lumi-style-btn lumi-pxbtn';
        styleBtn.appendChild(iconCanvas('palette'));
        stylePanel = document.createElement('div');
        stylePanel.className = 'lumi-panel';
        stylePanel.hidden = true;
        styleBtn.addEventListener('click', () => { stylePanel.hidden = !stylePanel.hidden; SFX.pop(); });
        // клик мимо панели — закрыть (путь события, а не target: снаружи Shadow DOM target — это хост)
        on(document, 'pointerdown', e => {
            const path = e.composedPath ? e.composedPath() : [e.target];
            if (!stylePanel.hidden && !path.includes(stylePanel) && !path.includes(styleBtn)) stylePanel.hidden = true;
        });
        layer.appendChild(styleBtn);
        layer.appendChild(stylePanel);
        fillStylePanel();
    }

    function fillStylePanel() {
        const panel = stylePanel;
        panel.innerHTML = '';
        const hairs = ui('hairs') || {}, styles = ui('styles') || {}, outfits = ui('outfits') || {};
        const sections = [
            ['lang', ui('lang'), Object.entries(LANG.LANGS).map(([k, v]) => ({ k, label: v }))],
            ['who', ui('who'), Object.keys(BODIES).map(k => ({ k, label: ui(k) || BODIES[k].name }))],
            ['hair', ui('hair'), Object.entries(HAIR_COLORS).map(([k, v]) => ({
                k, label: hairs[k] || v.name,
                swatch: v.hsl ? toHex(hsl(...v.hsl)) : 'linear-gradient(135deg,#ff5e7e,#ffd23f,#4fe0a0,#4fb8e8,#a77bff)'
            }))],
            ['style', ui('style'), Object.entries(HAIRSTYLES).map(([k, v]) => ({ k, label: styles[k] || v }))],
            ['outfit', ui('outfit'), Object.entries(OUTFITS).map(([k, v]) => ({ k, label: outfits[k] || v }))],
            ['color', ui('color'), Object.entries(OUTFIT_COLORS).map(([k, v]) => ({ k, label: k, swatch: v }))]
        ];

        const head = document.createElement('div');
        head.className = 'lumi-panel-head';
        const ttl = document.createElement('b');
        ttl.textContent = shortName() + ' ✨';
        head.appendChild(ttl);
        const close = document.createElement('button');
        close.className = 'lumi-panel-x'; close.textContent = '✕'; close.title = ui('close');
        close.addEventListener('click', () => { panel.hidden = true; });
        head.appendChild(close);
        panel.appendChild(head);

        const buttons = [];
        sections.forEach(([key, title, items]) => {
            const sec = document.createElement('div');
            sec.className = 'lumi-panel-sec';
            const h = document.createElement('div');
            h.className = 'lumi-panel-title'; h.textContent = title;
            const row = document.createElement('div');
            row.className = 'lumi-panel-row' + (items[0].swatch ? ' swatches' : '');
            items.forEach(it => {
                const b = document.createElement('button');
                b.className = 'lumi-opt';
                b.title = it.label;
                b.dataset.key = key; b.dataset.val = it.k;          // для «режиссёра» ролика
                if (it.swatch) { b.classList.add('swatch'); b.style.background = it.swatch; }
                else b.textContent = it.label;
                b.addEventListener('click', () => {
                    if (look[key] === it.k) return;
                    look[key] = it.k;
                    applyLook(true);
                    if (key === 'lang') {
                        // новый язык: меню на нём же, а она говорит, что теперь говорит на нём
                        fillStylePanel(); updateTitles();
                        SFX.sparkle(); sayL('langSet', 1.8);
                        return;
                    }
                    paint();
                    restyled();
                    if (key === 'who') { fillStylePanel(); updateTitles(); sayL(it.k === 'adult' ? 'introLia' : 'introLumi', 1.6); }
                });
                buttons.push([key, it.k, b]);
                row.appendChild(b);
            });
            sec.appendChild(h); sec.appendChild(row);
            panel.appendChild(sec);
        });

        // ----- события: как часто крадёт слова и красит экран -----
        const ev = document.createElement('div');
        ev.className = 'lumi-panel-sec';
        const evTitle = document.createElement('div');
        evTitle.className = 'lumi-panel-title'; evTitle.textContent = ui('events');
        ev.appendChild(evTitle);
        [['steal', ui('steal')], ['paint', ui('paint')]].forEach(([key, label]) => {
            const box = document.createElement('div');
            box.className = 'lumi-rate';
            const top = document.createElement('div');
            top.className = 'lumi-rate-top';
            const name = document.createElement('span');
            name.textContent = label;
            const val = document.createElement('span');
            val.className = 'lumi-rate-val';
            top.appendChild(name); top.appendChild(val);
            const row = document.createElement('div');
            row.className = 'lumi-rate-row';
            const input = document.createElement('input');
            input.type = 'range'; input.min = 0; input.max = RATE_STEPS.length - 1; input.step = 1;
            let best = 0;
            RATE_STEPS.forEach((v, i) => { if (Math.abs(v - rates[key]) < Math.abs(RATE_STEPS[best] - rates[key])) best = i; });
            input.value = best;
            input.setAttribute('aria-label', label);
            const show = () => { val.textContent = rateLabel(rates[key]); };
            input.addEventListener('input', () => {
                rates[key] = RATE_STEPS[+input.value];
                store.set('rates', JSON.stringify(rates));
                show();
                if (key === 'steal') nextStealAt = scheduleSteal(T); else nextPaintAt = schedulePaint(T);
            });
            const now = document.createElement('button');
            now.className = 'lumi-opt lumi-rate-now';
            now.textContent = '▶'; now.title = ui('now');
            now.addEventListener('click', () => {
                panel.hidden = true;
                if (key === 'steal') nextStealAt = T; else { nextPaintAt = T; if (paintLeft) sayL('wipeFirst', 1.6); }
            });
            show();
            row.appendChild(input); row.appendChild(now);
            box.appendChild(top); box.appendChild(row);
            ev.appendChild(box);
        });
        panel.appendChild(ev);

        const reset = document.createElement('button');
        reset.className = 'lumi-opt lumi-reset';
        reset.textContent = ui('reset');
        // сброс внешнего вида; язык остаётся тем, что выбран
        reset.addEventListener('click', () => {
            Object.assign(look, DEFAULT_LOOK, { lang: look.lang });
            applyLook(true); fillStylePanel(); updateTitles(); restyled();
        });
        panel.appendChild(reset);

        function paint() { buttons.forEach(([key, k, b]) => b.classList.toggle('active', look[key] === k)); }
        paint();
    }

    // подсказки кнопок и имя персонажа — на выбранном языке
    let updateMuteTitle = () => { };
    function updateTitles() {
        const n = shortName();
        if (canvas) canvas.title = hit.title = n;
        if (styleBtn) styleBtn.title = ui('customize')(n);
        updateMuteTitle();
        if (layer) syncUI();
        if (bucket) bucket.el.title = ui('bucket');
        if (sponge) sponge.el.title = ui('sponge');
    }

    // новый образ — Люми кружится и радуется
    let restyleT = -10;
    function restyled() {
        SFX.sparkle();
        if (heist || rag || state === 'jump') return;
        if (T - restyleT > 1.5) { sayL('newLook', 1.4); setState('twirl', 1.1); }
        restyleT = T;
    }

    // звук (src/audio.js); если его нет — тихая заглушка
    const AUD = LUMI.audio || { sfx: new Proxy({}, { get: () => () => { } }), voice() { }, music() { }, isMuted: () => true, setMuted() { } };
    const SFX = AUD.sfx;

    // ---------- языки (src/lang.js) ----------
    const LANG = LUMI.lang || { LANGS: { en: 'English' }, LINES: {}, UI: {} };
    // реплика по ключу на выбранном языке (если перевода нет — английская); mood — интонация голоса
    function sayL(key, seconds) {
        const e = LANG.LINES[key];
        if (!e) return;
        const v = e[look.lang] || e.en;
        say(Array.isArray(v) ? rnd(v) : v, seconds, e.mood);
    }
    // подпись меню на выбранном языке
    const ui = key => { const t = LANG.UI[look.lang] || LANG.UI.en || {}; return t[key]; };
    const shortName = () => String(ui(look.who === 'adult' ? 'adult' : 'kid') || 'Lumi').split(' (')[0];
    const objName = () => ui(look.who === 'adult' ? 'lia' : 'lumi') || shortName();

    function say(text, seconds, mood) {
        bubble.textContent = text;
        bubble.classList.add('show');
        bubbleTimer = seconds || 2.2;
        AUD.voice(text, mood);   // каждая реплика — голосом-лепетом с интонацией по настроению
    }

    function fx(symbol, cls, opts) {
        if (reduced) return;
        const s = document.createElement('span');
        s.className = 'lumi-fx ' + (cls || '');
        s.textContent = symbol;
        const o = opts || {};
        const fxX = x + CX * S + (o.dx != null ? o.dx : dir * 4 * S) + (Math.random() * 10 - 5);
        const fxY = y - (o.dy != null ? o.dy : 28) * S;
        s.style.left = fxX + 'px';
        s.style.top = fxY + 'px';
        layer.appendChild(s);
        s.addEventListener('animationend', () => s.remove());
    }

    function dust() {
        SFX.thump();
        skFv += 7;   // от толчка юбка подпрыгивает «колоколом»
        fx('▪', 'dust left', { dx: -5 * S, dy: 2 });
        fx('▪', 'dust right', { dx: 5 * S, dy: 2 });
    }

    // ---------- связь с сайтом ----------
    // Сайт сообщает ей о происходящем через Lumi.right() / Lumi.wrong() / Lumi.word(слово, перевод)
    // (или атрибутом data-lumi="right" / "wrong" на кнопках). Слово она читает в книжке и поёт.
    let curWord = '', curTr = '';
    const currentWord = () => curWord;
    const currentTranslation = () => curTr;
    const busy = () => !ready || heist || rag || portal || paintJob || !enabled;

    function reactRight() {
        if (busy()) return;
        jumpTo(platform, x, { dur: 0.5, h: 30, after: () => setState('cheer', 1.2) });
        sayL('right', 1.6);
        fx('✦', 'star'); fx('♥', 'heart', { dx: -3 * S });
    }
    function reactWrong() {
        if (busy()) return;
        setState('sad', 2);
        sayL('wrong', 1.8);
    }
    // quiet = true — только запомнить слово, без прыжка (например, при смене экрана)
    function setWord(w, tr, quiet) {
        w = w == null ? '' : String(w).trim();
        const changed = w !== curWord;
        curWord = w; curTr = tr == null ? '' : String(tr).trim();
        if (changed && w && !quiet && !busy() && state !== 'jump') onWordChange();
    }

    const STATE_SOUND = { twirl: 'twirl', cheer: 'jingle', sad: 'sad', stretch: 'yawn' };
    function setState(s, t) {
        if (s !== state && STATE_SOUND[s]) SFX[STATE_SOUND[s]]();
        state = s; timer = t; animT = 0; fxT = 0;
    }

    function jumpTo(pi, tx, opts) {
        const r = platformRect(pi);
        if (!r) return false;
        const tgt = clampX(r, tx);
        const dist = Math.abs(tgt - x);
        const rise = Math.max(0, y - r.top);      // насколько цель выше (прыжок вверх)
        jump = {
            x0: x, y0: y, x1: tgt, pi, t: 0, phase: 'crouch', pt: 0,
            // высокий прыжок дольше и с запасом по высоте — она «перелетает» край и мягко садится на него
            dur: (opts && opts.dur) || 0.55 + dist / 700 + Math.max(0, r.top - y) / 600 + rise / 650,
            h: (opts && opts.h) || 30 + dist * 0.12 + rise * 0.3,
            crouch: 0.11 + Math.min(0.35, rise / 1100),   // перед большим прыжком дольше приседает
            after: opts && opts.after,
            spin: (opts && opts.spin) || 0
        };
        if (rise > 140 && !(opts && opts.quiet)) sayL('hop', 1);
        if (dist > 2) dir = tgt >= x ? 1 : -1;
        setState('jump', 99);
        return true;
    }

    function startWalk(run) {
        const r = platformRect(platform);
        if (!r) return setState('idle', 1);
        walkTarget = clampX(r, r.left - CX * S + Math.random() * (r.right - r.left));
        if (Math.abs(walkTarget - x) < 14) return setState('idle', 1.2);
        const nd = walkTarget > x ? 1 : -1;
        if (nd !== dir) { sqx = 0.78; sqy = 1.08; }   // разворот — быстрый «сплющ»
        dir = nd;
        walkSpeed = run ? 135 : 50;
        curSpeed = 0;
        setState(run ? 'run' : 'walk', 99);
    }

    let calm = false;   // mascot.calm(true) — без случайных выходок (для ролика): просто стоит и смотрит
    function pickNext() {
        if (calm) return setState('idle', 1.5);
        const opts = [
            [26, () => startWalk(false)],
            [7, () => startWalk(true)],
            [10, () => setState('idle', 1.5 + Math.random() * 2)],
            [6, () => { setState('wave', 1.6); if (Math.random() < 0.6) sayL('hi'); }],
            [7, () => {
                setState('read', 4);
                const w = currentWord(), tr = currentTranslation();
                const line = tr ? '📖 ' + tr : (w ? '📖 ' + w + '…' : '📖 Hmm…');
                setTimeout(() => state === 'read' && say(line, 2.5), 900);
            }],
            [7, () => { setState('sing', 3.4); const w = currentWord(); say(w ? '♪ ' + w + ' ♪' : '♪ La-la-la ♪', 2.8); }],
            [5, () => setState('dance', 2.8)],
            [5, () => setState('twirl', 1.3)],
            [5, () => setState('stretch', 1.8)],
            [4, () => { setState('look', 1.8); }],
            [6, () => setState('sit', 3 + Math.random() * 3)],
            [3, () => setState('think', 2.2)],
            [5, () => doFlip(false)],
            [3, () => setState('sneeze', 2.2)],
            [3, () => setState('hiccup', 2.6)],
            [9, () => {
                const others = PIDS.filter(i => i !== platform && platformRect(i));
                const pi = others.length ? rnd(others) : platform;
                const pr = platformRect(pi);
                if (!pr || !jumpTo(pi, pr.left - CX * S + Math.random() * (pr.right - pr.left))) setState('idle', 1);
            }]
        ];
        let roll = Math.random() * opts.reduce((s, o) => s + o[0], 0);
        for (const [w, fn] of opts) { roll -= w; if (roll <= 0) return fn(); }
    }

    // сальто: назад на месте или вперёд с перелётом
    function doFlip(forceBack) {
        const r = platformRect(platform);
        if (!r) return setState('idle', 1);
        const back = forceBack || Math.random() < 0.5;
        const tx = back ? x : clampX(r, x + dir * 70);
        const ok = jumpTo(platform, tx, {
            dur: back ? 0.72 : 0.78, h: back ? 50 : 44, spin: back ? -360 : 360,
            after: () => { sayL('flipDone', 1.2); setState('cheer', 0.8); }
        });
        if (ok) SFX.twirl(); else setState('idle', 1);
    }

    function onPoke() {
        if (heist) return catchHeist();
        if (paintJob) { sayL('busyPaint', 1.4); SFX.pop(); return; }
        if (state === 'sleep' || state === 'sit') sayL('awake', 1.6);
        else sayL('poke', 1.6);
        fx('♥', 'heart'); fx('♥', 'heart', { dx: -3 * S });
        SFX.pop();
        jumpTo(platform, x, { dur: 0.5, h: 26, after: () => setState(Math.random() < 0.5 ? 'twirl' : 'cheer', 1.2) });
    }

    function onWordChange() {
        if (!ready) return;
        requestAnimationFrame(() => {
            if (heist || rag || portal || paintJob || !enabled) return;
            // новое слово — прыгает на самый «внутренний» край (последний в списке платформ, не пол)
            let pi = PIDS.filter(i => i !== FLOOR && platformRect(i)).pop();
            if (pi == null) pi = firstPlatform();
            const r = pi == null ? null : platformRect(pi);
            if (!r) return;
            const w = currentWord();
            jumpTo(pi, r.left - CX * S + Math.random() * (r.right - r.left), {
                after: () => { setState('cheer', 1.4); if (w) say(w + '!', 1.8); fx('✦', 'star'); fx('✦', 'star', { dx: -4 * S }); }
            });
        });
    }

    // ---------- кража слова ----------
    // Фазы: sneak (на цыпочках) → sneakHop → grab → flee (прыжки по экрану)
    //       → по клику: knock (падает) → lie → sniff (хнычет) → giggle (хихикает) → домой.
    let heist = null, rot = 0, tRot = 0;
    let nextStealAt = scheduleSteal(0);

    // экспоненциальная пауза: в среднем rate раз в минуту, но не по расписанию
    function scheduleAt(now, rate) {
        if (!(rate > 0)) return Infinity;
        return now + (-Math.log(1 - Math.random()) * 60 / rate);
    }
    function scheduleSteal(now) { return scheduleAt(now, rates.steal); }
    // покраска: первая — не раньше чем через полминуты после загрузки
    function schedulePaint(now) { return scheduleAt(Math.max(now, 30), rates.paint); }
    let nextPaintAt = schedulePaint(0);

    // видимая область экрана в координатах слоя (слой закреплён по окну)
    function viewport() {
        const c = origin();
        return { l: -c.left, t: -c.top, r: window.innerWidth - c.left, b: window.innerHeight - c.top };
    }

    const TOKEN = /\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic})*|[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu;
    function findTarget() {
        let root = null;
        try { root = document.querySelector(CFG.stealFrom || 'body'); } catch (_) { }
        if (!root) return null;
        // не трогаем служебное, редактируемое, SVG и всё, что сайт пометил data-lumi-ignore или stealIgnore
        let skip = 'script, style, noscript, template, select, option, textarea, input, svg, [contenteditable], .sr-only, [aria-hidden="true"], [data-lumi-ignore], .lumi-host';
        if (CFG.stealIgnore) {
            try { document.querySelector(CFG.stealIgnore); skip += ', ' + CFG.stealIgnore; } catch (_) { }
        }
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode(n) {
                const el = n.parentElement;
                if (!el || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
                if (el.closest(skip)) return NodeFilter.FILTER_REJECT;
                if (el.offsetParent === null) return NodeFilter.FILTER_REJECT;
                return NodeFilter.FILTER_ACCEPT;
            }
        });
        const cands = [];
        for (let n; (n = walker.nextNode());) {
            TOKEN.lastIndex = 0;
            for (let m; (m = TOKEN.exec(n.nodeValue));) if (m[0].length <= 24) cands.push([n, m.index, m[0].length]);
        }
        for (let tries = 0; tries < 30 && cands.length; tries++) {
            const [n, i, len] = cands.splice(Math.floor(Math.random() * cands.length), 1)[0];
            const range = document.createRange();
            range.setStart(n, i); range.setEnd(n, i + len);
            const r = range.getBoundingClientRect();
            if (r.width < 4 || r.height < 4) continue;
            if (r.top < 40 || r.bottom > innerHeight - 4 || r.left < 4 || r.right > innerWidth - 4) continue;
            if (getComputedStyle(n.parentElement).visibility === 'hidden') continue;
            return range;
        }
        return null;
    }

    function startHeist() {
        nextStealAt = scheduleSteal(T);
        const range = findTarget();
        if (!range) return;
        const span = document.createElement('span');
        span.className = 'lumi-slot';
        try { range.surroundContents(span); } catch (e) { return; }
        jump = null;
        setState('heist', 999);
        heist = { phase: 'sneak', span, clone: null, t: 0, since: 0, arc: null, returned: false, returning: false, stepT: 0 };
        fx('…', 'note');
        AUD.music('sneak');
    }

    // точка «стоя на слове» (ноги Люми) в координатах слоя
    function slotTarget() {
        const c = origin(), r = heist.span.getBoundingClientRect();
        return { fx: r.left + r.width / 2 - c.left, fy: r.top - c.top + Math.min(6, r.height * 0.15) };
    }

    function liftWord() {
        const h = heist, s = h.span, cs = getComputedStyle(s);
        const c = origin(), r = s.getBoundingClientRect();
        const cl = document.createElement('span');
        cl.className = 'lumi-loot';
        cl.textContent = s.textContent;
        const fs = parseFloat(cs.fontSize) || 16;
        Object.assign(cl.style, {
            fontFamily: cs.fontFamily, fontWeight: cs.fontWeight, fontStyle: cs.fontStyle,
            color: cs.color, fontSize: fs + 'px'
        });
        h.fs = fs;
        h.cx = r.left - c.left; h.cy = r.top - c.top;
        cl.style.transform = `translate(${h.cx}px, ${h.cy}px)`;
        layer.appendChild(cl);
        s.style.visibility = 'hidden';
        h.clone = cl;
        requestAnimationFrame(() => { cl.style.fontSize = Math.min(fs, 30) + 'px'; });
    }

    function fxAt(sym, cls, left, top) {
        if (reduced) return;
        const s = document.createElement('span');
        s.className = 'lumi-fx ' + (cls || '');
        s.textContent = sym;
        s.style.left = left + 'px'; s.style.top = top + 'px';
        layer.appendChild(s);
        s.addEventListener('animationend', () => s.remove());
    }

    // слово летит обратно на своё место
    function returnWord() {
        const h = heist;
        if (!h || h.returned) return;
        h.returned = true;
        const s = h.span, cl = h.clone;
        const unwrap = () => {
            if (cl) cl.remove();
            if (s.isConnected) {
                const par = s.parentNode;
                while (s.firstChild) par.insertBefore(s.firstChild, s);
                par.removeChild(s);
                par.normalize();
            }
        };
        if (!cl) return unwrap();
        if (!s.isConnected) {
            cl.style.transition = 'opacity .4s';
            cl.style.opacity = '0';
            return setTimeout(unwrap, 420);
        }
        const c = origin(), r = s.getBoundingClientRect();
        h.returning = true;
        cl.style.transition = 'transform .75s cubic-bezier(.3,1.5,.5,1), font-size .75s';
        cl.style.fontSize = h.fs + 'px';
        cl.style.transform = `translate(${r.left - c.left}px, ${r.top - c.top}px)`;
        setTimeout(() => {
            unwrap();
            fxAt('✦', 'star', r.left - c.left + r.width / 2, r.top - c.top - 6);
        }, 780);
    }

    // дуга прыжка из текущей точки к ногам в (feetX, feetY)
    function makeArc(feetX, feetY, dur, h) {
        const a = { x0: x, y0: y, x1: feetX - CX * S, y1: feetY, t: 0, dur, h };
        const d = a.x1 - x;
        if (Math.abs(d) > 2) dir = d > 0 ? 1 : -1;
        return a;
    }
    function arcTo(feetX, feetY, dur, h) { heist.arc = makeArc(feetX, feetY, dur, h); }
    function arcStep(dt, arc) {
        const a = arc || heist.arc;
        a.t = Math.min(1, a.t + dt / a.dur);
        const t = a.t;
        x = a.x0 + (a.x1 - a.x0) * t;
        y = a.y0 + (a.y1 - a.y0) * t - 4 * a.h * t * (1 - t);
        return t >= 1;
    }

    function nextHop() {
        const vp = viewport(), m = 30;
        const tx = vp.l + m + Math.random() * Math.max(10, vp.r - vp.l - 2 * m);
        const minY = vp.t + (M.h + 1) * S + 60, maxY = vp.b - 8;
        const ty = minY + Math.random() * Math.max(0, maxY - minY);
        const dist = Math.hypot(tx - (x + CX * S), ty - y);
        arcTo(tx, ty, 0.45 + dist / 1100, 30 + Math.random() * 60);
        SFX.hop();
    }

    // «стукнули» мышкой
    function catchHeist() {
        const h = heist;
        if (['knock', 'lie', 'sniff', 'giggle', 'ouch'].includes(h.phase) || h.caught) return;
        if (!h.clone) {
            // поймали, пока только подкрадывалась: не падает — хватается за голову «ауч»
            h.caught = true;
            AUD.music(null);
            SFX.bonk();
            sayL('ouch', 1.2);
            fx('💢', 'idea', { dx: dir * 4 * S, dy: 33 });
            sqx = 0.85; sqy = 1.12;
            // если была в прыжке к слову — сначала приземлится, потом «ауч»
            if (h.phase !== 'sneakHop') { h.phase = 'ouch'; h.t = 0; fxT = 0; }
            return;
        }
        fx('💥', 'idea', { dx: 0, dy: 20 });
        AUD.music(null);
        SFX.bonk(); SFX.slide();   // «бдыщ» и свист падения
        sayL('knocked', 1);
        returnWord();
        const vp = viewport(), floor = vp.b - 6;
        const kx = clamp(x + CX * S - dir * 45, vp.l + 40, vp.r - 40);
        const fall = Math.max(0, floor - y);
        arcTo(kx, floor, 0.45 + Math.sqrt(fall) / 30, 24);
        dir = -dir; // отлетает спиной вперёд, лицом к «обидчику»
        h.phase = 'knock'; h.t = 0;
    }

    function endHeist() {
        if (!heist) return;
        returnWord();
        AUD.music(null);
        heist = null; tRot = 0;
        nextStealAt = scheduleSteal(T);
        const home = firstPlatform(), r = home == null ? null : platformRect(home);
        if (!r || !jumpTo(home, clampX(r, x), { after: () => setState('idle', 1) })) setState('idle', 1);
    }

    function updateHeist(dt, p) {
        const h = heist;
        h.t += dt; h.since += dt;
        let sx = 1, sy = 1;
        // слово пропало со страницы (сменился экран) — просто идём домой
        if (['sneak', 'sneakHop', 'grab'].includes(h.phase) && !h.span.isConnected) { endHeist(); return { p, sx, sy }; }

        switch (h.phase) {
            case 'sneak': { // тихо и быстро, на цыпочках, по своей платформе
                const tg = slotTarget(), r = platformRect(platform);
                const goal = r ? clampX(r, tg.fx - CX * S) : x;
                if (r) y = r.top;
                const d = goal - x;
                if (Math.abs(d) > 1) dir = d > 0 ? 1 : -1;
                x += Math.sign(d) * Math.min(Math.abs(d), 170 * dt);
                h.stepT += dt;
                if (h.stepT > 0.13 && Math.abs(d) > 2) { h.stepT = 0; SFX.step(); }   // тихие шажки на цыпочках
                p = { ...p, legs: 'walk', phase: h.t * 24, bob: 1, armF: 'back', armB: 'back', eyes: 'down', mouth: 'smile', armSwing: 0 };
                sy = 0.93; sx = 1.04;
                if (Math.abs(d) < 2 || h.t > 4) {
                    const t2 = slotTarget();
                    const dist = Math.hypot(t2.fx - (x + CX * S), t2.fy - y);
                    h.t = 0;
                    if (dist < 8) h.phase = 'grab';
                    else { arcTo(t2.fx, t2.fy, 0.32 + dist / 1500, 12 + dist * 0.05); h.phase = 'sneakHop'; }
                }
                break;
            }
            case 'sneakHop':
                p = { ...p, legs: 'tuck', bob: 1, armF: 'back', armB: 'back', eyes: 'down', mouth: 'smile' };
                if (arcStep(dt)) { h.phase = h.caught ? 'ouch' : 'grab'; h.t = 0; fxT = 0; sqx = 1.08; sqy = 0.92; }
                break;
            case 'grab': {
                const tg = slotTarget();
                x = tg.fx - CX * S; y = tg.fy;
                const up = h.t > 0.18;
                p = { ...p, bob: 1, armF: up ? 'up' : 'down', armB: up ? 'up' : 'down', eyes: 'happy', mouth: up ? 'open' : 'smile' };
                if (up && !h.clone) { liftWord(); SFX.steal(); AUD.music('chase'); sayL('grab', 1.6); fx('✦', 'star'); }
                if (h.t > 0.45) { h.phase = 'flee'; h.t = 0; h.since = 0; nextHop(); }
                break;
            }
            case 'flee': {
                const rising = h.arc.t < 0.45;
                p = { ...p, legs: rising ? 'tuck' : 'fall', armF: 'up', armB: 'up', eyes: 'happy', mouth: 'open', bob: 0 };
                if (arcStep(dt)) {
                    sqx = 1.15; sqy = 0.85; dust();
                    if (h.since > MASCOT_FLEE_GIVE_UP_SECONDS) { sayL('giveUp', 1.8); endHeist(); break; }
                    if (Math.random() < 0.3) sayL('tease', 1.3);
                    nextHop();
                }
                break;
            }
            case 'ouch':
                // держится обеими руками за голову, зажмурилась, чуть пригнулась
                p = { ...p, armF: 'head', armB: 'head', eyes: 'closed', mouth: 'o', bob: 1, wave: 0.3 };
                sy = 0.95;
                if (fxT > 0.35 && h.t < 1) { fxT = 0; fx(rnd(['✦', '✧']), 'star', { dx: (Math.random() - 0.5) * 8 * S, dy: 33 }); SFX.twinkle(); }
                if (h.t > 1.3) { sayL('caught', 1.4); endHeist(); }
                break;
            case 'knock':
                p = { ...p, legs: 'fall', armF: 'out', armB: 'up', eyes: 'closed', mouth: 'o' };
                tRot = -90 * Math.min(1, h.arc.t * 1.6);
                if (arcStep(dt)) { h.phase = 'lie'; h.t = 0; fxT = 0; sqx = 1.15; sqy = 0.85; dust(); }
                break;
            case 'lie':
                tRot = -90;
                p = { ...p, eyes: 'closed', mouth: 'o', armF: 'out', armB: 'out', bob: 0 };
                if (fxT > 0.35) { fxT = 0; fx(rnd(['✦', '✧', '★']), 'star', { dx: -dir * 24 * S, dy: 6 }); SFX.twinkle(); }
                if (h.t > 1.1) {
                    h.phase = 'sniff'; h.t = 0; fxT = 0;
                    sayL('cry', 1.7);
                }
                break;
            case 'sniff': // садится и хнычет
                tRot = 0;
                p = { ...p, legs: 'sit', sitDrop: 8, armF: 'cheek', armB: 'back', eyes: 'closed', mouth: 'o', bob: Math.floor(h.t / 0.16) % 2, wave: 0.2 };
                if (fxT > 0.4) { fxT = 0; fx('💧', 'note', { dx: dir * 5 * S, dy: 22 }); SFX.sniff(); }
                if (h.t > 1.8) {
                    SFX.giggle();
                    h.phase = 'giggle'; h.t = 0; fxT = 0;
                    sayL('giggle', 1.6);
                }
                break;
            case 'giggle': // хихикает
                p = { ...p, legs: 'sit', sitDrop: 8, armF: 'cheek', armB: 'back', eyes: 'happy', mouth: 'open', bob: Math.floor(h.t / 0.09) % 2 };
                sx = 1 + Math.sin(h.t * 40) * 0.025;
                if (fxT > 0.4) { fxT = 0; fx(rnd(['♪', '♥']), rnd(['note', 'heart'])); }
                if (h.t > 1.5) endHeist();
                break;
        }

        // добыча над головой
        if (heist && h.clone && !h.returning) {
            const cl = h.clone, w = cl.offsetWidth, hh = cl.offsetHeight;
            const tx = x + CX * S - w / 2, ty = y - (M.h + 1) * S - hh;
            const k = Math.min(1, dt * 16);
            h.cx += (tx - h.cx) * k; h.cy += (ty - h.cy) * k;
            cl.style.transform = `translate(${h.cx.toFixed(1)}px, ${h.cy.toFixed(1)}px) rotate(${(Math.sin(T * 8) * 6).toFixed(1)}deg)`;
        }
        return { p, sx, sy };
    }

    // ---------- покраска валиком, ведро и губка ----------
    // Люми ставит рядом ведро с краской (возле него ложится губка), макает валик и, шагая вдоль края,
    // закрашивает стену вокруг себя: руки с валиком ходят вверх-вниз, полоса растёт по мере движения.
    // Краска на валике кончилась — возвращается к ведру, макает снова (новый цвет) и красит дальше.
    // Стирает пользователь губкой. Когда краски почти не осталось (одиночные пиксели и крошки не в счёт),
    // остатки тают сами, ведро и губка исчезают, а Люми расстраивается.
    let paintJob = null, paintLeft = false, pc = null, pctx = null, sponge = null, bucket = null;
    let paintAnchor = null;              // к какому краю привязана картина: { pi, padL, padT }
    let paintInit = 0, paintLastCheck = 0, wipeStage = 0;
    let rollerTip = null;                // валик в координатах спрайта (запоминается при отрисовке)
    const CELL = 16;                     // клетка подсчёта, px
    const LOADS = 3;                     // сколько раз макает валик

    // Холст краски привязан к краю (платформе) и едет вместе с ним при прокрутке.
    function makePaintCanvas(pi, r) {
        if (!pc) {
            pc = document.createElement('canvas');
            pc.className = 'lumi-paint';
            pctx = pc.getContext('2d', { willReadFrequently: true });
            layer.insertBefore(pc, layer.firstChild);            // под спрайтом и кнопками
        }
        const padL = 40 * S, padT = (M.h + 24) * S, padB = 10 * S;
        paintAnchor = { pi, padL, padT };
        pc.width = Math.round(r.right - r.left + padL * 2);
        pc.height = Math.round(padT + padB);
        pc.style.width = pc.width + 'px';
        pc.style.height = pc.height + 'px';
        pc.style.opacity = '';
        placePaint();
    }
    // начало холста в координатах слоя (null — края сейчас нет на экране)
    function paintOrigin() {
        if (!paintAnchor) return null;
        const r = rawPlatform(paintAnchor.pi);
        return r ? { x: Math.round(r.left - paintAnchor.padL), y: Math.round(r.top - paintAnchor.padT) } : null;
    }
    function placePaint() {
        if (!pc) return null;
        const o = paintOrigin();
        if (!o) { pc.style.display = 'none'; return null; }
        pc.style.display = '';
        pc.style.left = o.x + 'px'; pc.style.top = o.y + 'px';
        pctx.setTransform(1, 0, 0, 1, -o.x, -o.y);              // рисуем прямо в координатах слоя
        return o;
    }

    function wipeCanvas() {
        if (!pc) return;
        pctx.save(); pctx.setTransform(1, 0, 0, 1, 0, 0); pctx.clearRect(0, 0, pc.width, pc.height); pctx.restore();
    }

    // Сколько клеток ещё закрашено. Клетка считается краской, только если закрашено больше 12% её площади:
    // забытый пиксель, тонкая царапина или крошка у края на результат не влияют.
    function paintCells() {
        if (!pc) return 0;
        const w = pc.width, h = pc.height, d = pctx.getImageData(0, 0, w, h).data;
        let cells = 0;
        for (let cy = 0; cy < h; cy += CELL) for (let cx = 0; cx < w; cx += CELL) {
            const ye = Math.min(h, cy + CELL), xe = Math.min(w, cx + CELL);
            let n = 0, tot = 0;
            for (let yy = cy; yy < ye; yy += 2) for (let xx = cx; xx < xe; xx += 2) {
                tot++;
                if (d[(yy * w + xx) * 4 + 3] > 40) n++;
            }
            if (n > tot * 0.12) cells++;
        }
        return cells;
    }

    function setRollerColor(hex) {
        PAL.Z = hex; PAL.z = shade(hex, 0.78);
        HEX.Z = toRgb(PAL.Z); HEX.z = toRgb(PAL.z);
        if (bucket) paintIcon(bucket.el, 'bucket', { Z: hex, z: PAL.z });
    }

    // точка спрайта (столбец c, строка rr) в координатах слоя, с учётом разворота и сжатия
    function spriteToLayer(c, rr) {
        const ox = x + CX * S + S / 2, oy = y;
        const ex = (x + (c + 0.5) * S - ox) * sqx * dir, ey = (y - FOOT * S + (rr + 0.5) * S - oy) * sqy;
        return { x: ox + ex, y: oy + ey };
    }

    // валик прокатился от a до b: полоса шириной с валик, с фактурой ворса
    function rollerStroke(a, b, w, col) {
        const c = pctx, h = 2 * S;
        const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 2));
        for (let i = 1; i <= n; i++) {
            const t = i / n, cx = a.x + (b.x - a.x) * t, cy = a.y + (b.y - a.y) * t;
            c.fillStyle = col; c.fillRect(cx - w / 2, cy - h / 2, w, h);
            c.fillStyle = 'rgba(255,255,255,0.22)'; c.fillRect(cx - w * 0.3, cy - h / 2, 2, h);
            c.fillStyle = 'rgba(0,0,0,0.08)'; c.fillRect(cx + w * 0.22, cy - h / 2, 2, h);
        }
        // край ложится неровно
        if (Math.random() < 0.6) {
            c.fillStyle = col;
            c.beginPath(); c.arc(b.x + (Math.random() < 0.5 ? -w / 2 : w / 2), b.y, 1.5 + Math.random() * 2.5, 0, 7); c.fill();
        }
    }
    function drip(p, col) {
        const c = pctx, w = 3 + Math.random() * 3, len = 8 + Math.random() * 22;
        c.fillStyle = col;
        c.fillRect(p.x - w / 2, p.y, w, len);
        c.beginPath(); c.arc(p.x, p.y + len, w * 0.7, 0, 7); c.fill();
    }

    function startPaint() {
        nextPaintAt = schedulePaint(T);
        if (paintLeft) {
            if (paintOrigin()) return;                           // прошлую картину ещё не стёрли
            clearPaint();                                        // её край ушёл с экрана — забываем
        }
        const pi = platform, r = platformRect(pi);
        if (!r) return;
        const w = r.right - r.left, feet = x + CX * S;
        const pdir = (r.right - feet) >= (feet - r.left) ? 1 : -1;   // красит туда, где больше места
        const back = 40 * S;                                     // за спиной — ведро и губка
        const L = Math.min(clamp(w * 0.45, 160, 480), w - back - 16 * S);
        if (L < 90) return;
        const lo = pdir > 0 ? r.left + back : r.left + L + 12 * S;
        const hi = pdir > 0 ? r.right - L - 12 * S : r.right - back;
        const A = clamp(feet, Math.min(lo, hi), Math.max(lo, hi));
        makePaintCanvas(pi, r);
        wipeCanvas();
        wipeStage = 0;
        paintJob = { pi, phase: 'walkIn', t: 0, pdir, Arel: A - r.left, seg: L / LOADS, load: 0, h0: Math.random() * 360, col: PAL.Z, lastTip: null, wph: 0, sndT: 0, k: 0, lowSide: false };
        jump = null; homeJump = null;
        setState('paint', 999);
        sayL('paintStart', 1.8);
    }

    function updatePaint(dt, p) {
        const j = paintJob;
        j.t += dt;
        const r = platformRect(j.pi);
        if (!r) { finishPaint(false); return { p, sx: 1, sy: 1 }; }   // край пропал (сменился экран)
        platform = j.pi; y = r.top;
        const A = r.left + j.Arel, feet = x + CX * S;
        const hand = { ...p, prop: 'roller', armF: 'paint', armB: 'paintB', rollY: -2 };
        let sy = 1;
        const go = ph => { j.phase = ph; j.t = 0; };
        // шаг к точке tx; true — пришла
        const walkTo = (tx, speed) => {
            const d = tx - feet, st = Math.sign(d) * Math.min(Math.abs(d), speed * dt);
            x += st;
            if (Math.abs(d) > 1) dir = d > 0 ? 1 : -1;
            j.wph += Math.abs(st) * 0.17;
            p = { ...hand, legs: Math.abs(d) > 1 ? 'walk' : 'stand', phase: j.wph, bob: Math.abs(Math.sin(j.wph)) > 0.7 ? 1 : 0 };
            return Math.abs(d) <= 1;
        };
        switch (j.phase) {
            case 'walkIn':
                if (walkTo(A, 110)) go('setup');
                break;
            case 'setup':                                        // ставит ведро, рядом кладёт губку
                dir = j.pdir;
                p = { ...hand, rollY: 2, eyes: 'happy', mouth: 'open' };
                if (j.t > 0.2 && !bucket) spawnProps(j);
                if (j.t > 1) go('dip');
                break;
            case 'dip': {                                        // поворачивается к ведру и макает валик
                dir = -j.pdir;
                const k = Math.min(1, j.t / 0.3);
                p = { ...hand, rollY: 7 * k, eyes: 'down', mouth: 'o' };
                sy = 1 - 0.18 * k;
                if (j.t > 0.3 && !j.dipped) {
                    j.dipped = true;
                    j.col = toHex(hsl((j.h0 + j.load * 115) % 360, 0.8, 0.66));
                    setRollerColor(j.col);
                    SFX.splat();
                    if (bucket) fxAt('●', 'drop', bucket.x + bucket.size / 2, bucket.y + 2 * S);
                }
                if (j.t > 0.75) { j.dipped = false; go('toSeg'); }
                break;
            }
            case 'toSeg':
                if (walkTo(A + j.pdir * j.load * j.seg, 120)) { dir = j.pdir; j.lastTip = null; j.k = 0; go('paint'); }
                break;
            case 'paint': {                                      // красит: валик вверх-вниз, шажки вбок
                dir = j.pdir;
                const end = A + j.pdir * (j.load + 1) * j.seg, d = end - feet;
                const st = Math.sign(d) * Math.min(Math.abs(d), j.seg / 4.2 * dt);
                x += st;
                j.wph += Math.abs(st) * 0.12;
                j.k += dt * Math.PI * 2 * 1.5;
                const s = Math.sin(j.k), ry = -0.5 + 7.5 * s;      // кисти от −8 (над головой) до +7 (у пояса)
                sy = 1 - 0.2 * clamp((ry + 1) / 8, 0, 1);         // вниз — приседает
                p = { ...hand, rollY: ry, legs: Math.abs(st) > 0.05 && s < 0 ? 'walk' : 'stand', phase: j.wph, eyes: 'happy', mouth: s > 0 ? 'open' : 'smile', bob: 0, wave: 0.6 };
                if (rollerTip) {
                    const tip = spriteToLayer(rollerTip.c, rollerTip.r);
                    if (j.lastTip) rollerStroke(j.lastTip, tip, rollerTip.w * S * Math.abs(sqx), j.col);
                    // в нижней точке иногда стекает капля
                    const low = s > 0.95;
                    if (low && !j.lowSide && Math.random() < 0.45) drip({ x: tip.x + (Math.random() - 0.5) * rollerTip.w * S * 0.7, y: tip.y }, j.col);
                    j.lowSide = low;
                    j.lastTip = tip;
                }
                j.sndT += dt;
                if (j.sndT > 0.17) { j.sndT = 0; SFX.roll(); }
                if (Math.abs(d) < 0.5) {
                    j.load++;
                    if (j.load < LOADS) { if (Math.random() < 0.6) sayL('refill', 1.2); go('back'); }
                    else finishPaint(true);
                }
                break;
            }
            case 'back':                                         // краска кончилась — к ведру
                if (walkTo(A, 140)) go('dip');
                break;
        }
        leanT = 0;
        return { p, sx: 1, sy };
    }

    // complete — докрасила сама; false — прервали (схватили, сменился экран)
    function finishPaint(complete) {
        const j = paintJob;
        if (!j) return;
        paintJob = null;
        paintLeft = true;
        paintInit = paintCells();
        if (paintInit < 3) { clearPaint(); setState('idle', 1); return; }
        if (!bucket) spawnProps(j);
        if (!complete) return;
        dir = -j.pdir;                                           // оборачивается полюбоваться
        setState('cheer', 1.3);
        sayL('paintDone', 2.2);
        fx('✦', 'star'); fx('♥', 'heart', { dx: -3 * S });
        SFX.jingle();
    }

    // ----- ведро и губка: лежат на краю и едут вместе с ним -----
    function makeProp(icon, cls, pi, off) {
        const el = iconCanvas(icon, S);
        el.classList.add(cls);
        layer.appendChild(el);
        const pr = { el, size: 16 * S, pi, off, parked: true, x: 0, y: 0 };
        placeProp(pr);
        return pr;
    }
    function placeProp(pr) {
        if (pr.parked) {
            const r = rawPlatform(pr.pi);
            if (!r) { pr.el.style.display = 'none'; return; }
            pr.el.style.display = '';
            pr.x = r.left + pr.off - pr.size / 2;
            pr.y = r.top - pr.size + 2 * S;                      // у обеих иконок две пустые строки снизу
        }
        pr.el.style.left = Math.round(pr.x) + 'px';
        pr.el.style.top = Math.round(pr.y) + 'px';
    }
    function updateProps() {
        if (paintAnchor && pc) placePaint();
        if (bucket) placeProp(bucket);
        if (sponge && !sponge.held) placeProp(sponge);
    }

    function spawnProps(j) {
        if (!bucket) {
            bucket = makeProp('bucket', 'lumi-bucket', j.pi, j.Arel - j.pdir * 14 * S);
            bucket.el.title = ui('bucket');
            paintIcon(bucket.el, 'bucket', { Z: PAL.Z, z: PAL.z });
            SFX.thump();
        }
        if (!sponge) spawnSponge(j.pi, j.Arel - j.pdir * 30 * S);
    }

    function spawnSponge(pi, off) {
        const s = makeProp('sponge', 'lumi-sponge', pi, off);
        s.el.title = ui('sponge');
        Object.assign(s, { held: false, grab: null, last: null, sqT: 0 });
        sponge = s;
        const el = s.el;
        el.addEventListener('pointerdown', e => {
            if (e.button !== 0 || sponge !== s) return;
            e.preventDefault(); e.stopPropagation();
            try { el.setPointerCapture(e.pointerId); } catch (_) { }
            const l = toLayer(e);
            Object.assign(s, { held: true, parked: false, last: null, grab: { dx: l.x - s.x, dy: l.y - s.y } });
            el.classList.add('held');
            document.body.classList.add('lumi-wiping');
            SFX.pop();
        });
        el.addEventListener('pointermove', e => {
            if (sponge !== s || !s.held) return;
            const l = toLayer(e);
            s.x = l.x - s.grab.dx; s.y = l.y - s.grab.dy;
            placeProp(s);
            wipeAt(s.x + s.size / 2, s.y + s.size / 2);
        });
        const drop = () => {
            if (sponge !== s || !s.held) return;
            s.held = false; s.last = null;
            el.classList.remove('held');
            document.body.classList.remove('lumi-wiping');
            checkWipe(true);
        };
        el.addEventListener('pointerup', drop);
        el.addEventListener('pointercancel', drop);
    }

    function removeProps(anim) {
        document.body.classList.remove('lumi-wiping');
        [sponge, bucket].forEach(pr => {
            if (!pr) return;
            const el = pr.el;
            if (!anim) return el.remove();
            el.classList.add('gone');
            setTimeout(() => el.remove(), 450);
        });
        sponge = bucket = null;
    }

    function wipeAt(cx, cy) {
        if (!paintLeft && !paintJob) return;
        if (!placePaint()) return;
        const R = sponge.size * 0.6, a = sponge.last || { x: cx, y: cy };
        const c = pctx;
        c.save();
        c.globalCompositeOperation = 'destination-out';
        c.fillStyle = c.strokeStyle = '#000';
        c.lineWidth = R * 2; c.lineCap = 'round';
        c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(cx, cy); c.stroke();
        c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill();
        c.restore();
        const moved = Math.hypot(cx - a.x, cy - a.y);
        sponge.last = { x: cx, y: cy };
        sponge.sqT += moved;
        if (sponge.sqT > 70) {
            sponge.sqT = 0;
            SFX.squeak();
            fxAt(rnd(['○', '∘', '°']), 'soap', cx + (Math.random() - 0.5) * R, cy - R * 0.5);
        }
        if (wipeStage === 0 && moved > 0) { wipeStage = 1; wipeReact('start'); }
        checkWipe(false);
    }

    function checkWipe(force) {
        if (!paintLeft || paintJob || !pc) return;               // пока она красит — не считаем
        const now = performance.now();
        if (!force && now - paintLastCheck < 200) return;
        paintLastCheck = now;
        const left = paintCells();
        if (wipeStage === 1 && left < paintInit * 0.5) { wipeStage = 2; wipeReact('half'); }
        // «достаточно стёрто»: заметных пятен не больше 1% картины (минимум 2 клетки по 16 px).
        // Мелочь вроде забытого пикселя сюда вообще не попадает — такие клетки краской не считаются.
        if (left <= Math.max(2, paintInit * 0.01)) wipedOut();
    }

    const lumiFree = () => !rag && !heist && !paintJob && !portal && state !== 'jump';
    function wipeReact(stage) {
        if (stage === 'start') {
            sayL('wipeStart', 1.8);
            if (lumiFree()) { setState('idle', 2.5); sqx = 0.85; sqy = 1.12; }
        } else {
            sayL('wipeHalf', 1.8);
        }
    }

    function wipedOut() {
        paintLeft = false;
        // остатки — забытые пиксели и крошки — тают сами
        pc.style.opacity = '0';
        setTimeout(() => { if (!paintLeft && !paintJob) { wipeCanvas(); paintAnchor = null; pc.style.display = 'none'; pc.style.opacity = ''; } }, 750);
        if (sponge) fxAt('✦', 'star', sponge.x + sponge.size / 2, sponge.y);
        removeProps(true);
        if (lumiFree()) setState('sad', 3.2);
        sayL('wiped', 3);   // короче — целиком влезает в облачко
        fx('💧', 'note', { dx: 2 * S, dy: 30 });
        nextPaintAt = schedulePaint(T);
    }

    // убрать всё сразу (маскота отправили в портал, картина ушла с экрана)
    function clearPaint() {
        paintLeft = false;
        if (pc) { wipeCanvas(); pc.style.opacity = ''; pc.style.display = 'none'; }
        paintAnchor = null;
        removeProps(false);
    }

    // ---------- перетаскивание мышкой (рэгдолл) ----------
    // held — висит на курсоре как маятник (за голову или за ножку);
    // fly — брошена: летит, вращается, отскакивает от стенок экрана;
    // down — лежит после падения; getup — садится и потирает голову.
    const G = 2400;             // гравитация, px/с²
    let rag = null, press = null, mouse = { x: 0, y: 0 };
    // включён ли маскот; портал (анимация появления/ухода); масштаб «вырастания» из портала
    const savedOn = store.get('enabled');
    let enabled = savedOn == null ? CFG.enabled !== false : savedOn !== '0';
    let portal = null, portalBtn = null, pscale = 1, spriteVisible = true;
    // центр масс в координатах спрайта (зависит от выбранного персонажа)
    const comY = () => HEAD_TOP + M.com;

    function toLayer(e) {
        const c = origin();
        return { x: e.clientX - c.left, y: e.clientY - c.top };
    }

    function startDrag(part) {
        if (heist) { returnWord(); heist = null; nextStealAt = scheduleSteal(T); }
        if (paintJob) finishPaint(false);    // схватили посреди покраски — что успела, то и осталось
        jump = null; tRot = 0; rot = 0; sqx = 1; sqy = 1;
        const anchorY = part === 'head' ? (HEAD_TOP + 4) * S : (FOOT - 1) * S;
        const com = { x: x + CX * S, y: y - (FOOT - comY()) * S };
        rag = {
            phase: 'held', part, t: 0, talkT: 0, bonkT: 0, lastBonk: -1, bounces: 0, maxSpeed: 0,
            anchor: { ax: CX * S + S / 2, ay: anchorY },
            L: Math.abs(comY() * S - anchorY),
            com, prev: { ...com }, v: { x: 0, y: 0 }, theta: 0, omega: 0
        };
        setState('rag', 999);
        AUD.music(null);
        SFX.pop();
        document.body.classList.add('lumi-dragging');
        sayL(part === 'head' ? 'dragHead' : 'dragFoot', 1.6);
    }

    function releaseDrag() {
        document.body.classList.remove('lumi-dragging');
        if (!rag || rag.phase !== 'held') return;
        const r = rag;
        // переходим к свободному полёту вокруг центра масс
        r.phase = 'fly'; r.t = 0;
        r.anchor = { ax: CX * S + S / 2, ay: comY() * S };
        const sp = Math.hypot(r.v.x, r.v.y), cap = 2600;
        if (sp > cap) { r.v.x *= cap / sp; r.v.y *= cap / sp; }
        r.omega = clamp(r.omega, -1400, 1400);
        if (sp > 250) SFX.whoosh(sp / 1500);   // свист броска — тем громче, чем сильнее бросили
        if (sp > 700) sayL('fly', 1.4);
    }

    function surfaces() {
        const vp = viewport();
        const list = [{ l: vp.l, r: vp.r, y: vp.b - 2, pi: -1 }];
        PIDS.forEach(i => { const pr = platformRect(i); if (pr) list.push({ l: pr.left - 6, r: pr.right + 6, y: pr.top, pi: i }); });
        return list;
    }

    function bonk() {
        const r = rag;
        if (r.t - r.lastBonk < 0.25) return;
        r.lastBonk = r.t; r.bonkT = 0.35;
        SFX.bonk();
        sayL('bonk', 0.9);
        fxAt('💥', 'idea', r.com.x, r.com.y - 10 * S);
        sqx = 0.8; sqy = 1.15;
    }

    // ноги спрайта в мире при текущем угле
    function feetWorld() {
        const r = rag, a = r.theta * Math.PI / 180, D = (FOOT - comY()) * S;
        return { x: r.com.x - D * Math.sin(a), y: r.com.y + D * Math.cos(a) };
    }

    function land(s) {
        const r = rag;
        const th = ((r.theta % 360) + 540) % 360 - 180;
        const f = feetWorld();
        x = f.x - CX * S; y = f.y;
        rot = th * dir;
        dust();
        r.pi = s.pi; r.t = 0; fxT = 0;
        if (Math.abs(th) < 40) {           // приземлилась на ноги!
            tRot = 0; r.landY = s.y; r.phase = 'stuck';
            sqx = 1.2; sqy = 0.8;
            sayL('landed', 1.5);
            SFX.fanfare();
            fx('✦', 'star'); fx('✦', 'star', { dx: -4 * S });
            return;
        }
        tRot = (th > 0 ? 90 : -90) * dir;
        r.landY = s.y - 3 * S;
        r.phase = 'down';
        sayL('fell', 1.6);
    }

    function finishRag(st) {
        const pi = rag.pi;
        rag = null; tRot = 0;
        if (pi >= 0) { platform = pi; setState(st || 'idle', st ? 1.2 : 0.8); return; }
        // упала на низ экрана — прыгаем домой: на край контейнера или, если там тесно, на карточку
        const home = firstPlatform();
        if (home == null) { setState('idle', 1); return; }
        const pr = platformRect(home);
        setState(st || 'idle', 5);     // сначала немного постоит (или погрустит), прыжок — в update
        homeJump = { pi: home, x: clampX(pr, x), st, at: T + 0.6 };
    }

    function updateRag(dt, p) {
        const r = rag, c = r.com;
        r.t += dt; r.talkT += dt; r.bonkT = Math.max(0, r.bonkT - dt);
        let sx = 1, sy = 1;

        if (r.phase === 'held' || r.phase === 'fly') {
            const old = { x: c.x, y: c.y };
            const oldTheta = r.theta;
            if (r.phase === 'held') {
                // маятник: центр масс на «стержне» длины L от точки захвата (Verlet)
                const pv = mouse;
                const nx = c.x + (c.x - r.prev.x) * 0.985;
                const ny = c.y + (c.y - r.prev.y) * 0.985 + G * dt * dt;
                const dx = nx - pv.x, dy = ny - pv.y, d = Math.hypot(dx, dy) || 1;
                c.x = pv.x + dx / d * r.L; c.y = pv.y + dy / d * r.L;
                const th = r.part === 'head'
                    ? Math.atan2(-(c.x - pv.x), c.y - pv.y)
                    : Math.atan2(c.x - pv.x, -(c.y - pv.y));
                let dth = th * 180 / Math.PI - r.theta;
                dth = ((dth + 540) % 360) - 180;
                r.theta += dth;
                if (dt > 0) {
                    r.v.x += ((c.x - old.x) / dt - r.v.x) * 0.5;
                    r.v.y += ((c.y - old.y) / dt - r.v.y) * 0.5;
                    r.omega += ((r.theta - oldTheta) / dt - r.omega) * 0.3;
                }
                r.prev = old;
                // свист воздуха при сильной раскачке
                r.swishT = (r.swishT || 0) + dt;
                if (Math.abs(r.omega) > 450 && r.swishT > 0.3) { r.swishT = 0; SFX.swish(); }
                if (r.talkT > 2.6) {
                    r.talkT = 0;
                    const spin = Math.abs(r.omega) > 300;
                    sayL(spin ? 'dizzy' : r.part === 'foot' ? 'hangFoot' : 'hangHead', 1.6);
                }
            } else {
                // полёт: гравитация, вращение, отскоки от стенок
                r.v.y += G * dt;
                c.x += r.v.x * dt; c.y += r.v.y * dt;
                r.theta += r.omega * dt;
                r.omega *= Math.pow(0.55, dt);
                const vp = viewport(), R = 15 * S;
                if (c.x - R * 0.6 < vp.l && r.v.x < 0) { c.x = vp.l + R * 0.6; r.v.x = -r.v.x * 0.6; r.omega = -r.omega * 0.6 + r.v.y * 0.15; bonk(); }
                if (c.x + R * 0.6 > vp.r && r.v.x > 0) { c.x = vp.r - R * 0.6; r.v.x = -r.v.x * 0.6; r.omega = -r.omega * 0.6 - r.v.y * 0.15; bonk(); }
                if (c.y - R < vp.t && r.v.y < 0) { c.y = vp.t + R; r.v.y = -r.v.y * 0.5; r.omega *= -0.7; bonk(); }
                // приземление: на низ экрана или на верх больших контейнеров
                const lowOld = old.y + R * 0.8, low = c.y + R * 0.8;
                if (r.v.y > 0) {
                    // низ экрана (pi = -1) твёрдый всегда — даже если отпустили у самого края;
                    // контейнеры — только при пересечении сверху вниз
                    const hitS = surfaces()
                        .filter(s => s.pi === -1 ? low >= s.y : (lowOld <= s.y + 1 && low >= s.y && c.x >= s.l && c.x <= s.r))
                        .sort((a, b) => a.y - b.y)[0];
                    if (hitS) {
                        if (r.v.y > 650 && r.bounces < 2) {
                            r.bounces++;
                            SFX.boing();
                            c.y = hitS.y - R * 0.8;
                            r.v.y = -r.v.y * 0.38; r.v.x *= 0.65; r.omega = r.omega * 0.5 + r.v.x * 0.3;
                            sqx = 1.2; sqy = 0.8; dust();
                            sayL('bounce', 0.9);
                        } else {
                            land(hitS);
                            return updateRag(0, p);
                        }
                    }
                }
            }
            r.maxSpeed = Math.max(r.maxSpeed, Math.hypot(r.v.x, r.v.y));
            x = c.x - CX * S;
            y = c.y + (FOOT - comY()) * S;

            // поза: болтает руками и ногами, лицо по ситуации
            const speed = Math.hypot(r.v.x, r.v.y), wild = Math.abs(r.omega) > 150 || speed > 350;
            const k = Math.floor(r.t / (wild ? 0.1 : 0.22)) % 2;
            const upside = Math.abs(((r.theta % 360) + 540) % 360 - 180) > 100;
            let eyes = 'wide', mouth = 'open';
            if (r.bonkT > 0) { eyes = 'closed'; mouth = 'o'; }
            else if (Math.abs(r.omega) > 500) { eyes = 'closed'; mouth = 'open'; }
            else if (r.phase === 'held' && !wild) { eyes = upside ? 'closed' : 'down'; mouth = 'o'; }
            p = {
                ...p, bob: 0, eyes, mouth,
                legs: r.phase === 'held' && r.part === 'foot' ? 'fall' : (k ? 'tuck' : 'fall'),
                armF: wild ? (k ? 'up' : 'out') : (upside ? 'up' : 'out'),
                armB: wild ? (k ? 'out' : 'up') : 'out'
            };
            // волосы: гравитация и встречный поток, пересчитанные в систему координат спрайта
            const wx = -r.v.x * 0.003, wy = 1 - r.v.y * 0.003;
            const a = r.theta * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
            p.hairX = dir * (wx * ca + wy * sa);
            p.hairY = -wx * sa + wy * ca;
            p.wave = Math.min(1.6, 0.5 + speed / 600 + Math.abs(r.omega) / 600);
            p.flare = clamp(speed / 700 + (upside ? 0.4 : 0), 0.15, 1);
            if (r.bonkT > 0) { sx = 0.85; sy = 1.12; }
            return { p, sx, sy };
        }

        if (r.phase === 'stuck') {         // эффектно встала на ноги
            y = r.landY;
            p = { ...p, armF: 'up', armB: 'up', eyes: 'happy', mouth: 'open' };
            if (r.t > 1.1) finishRag('cheer');
            return { p, sx, sy };
        }

        if (r.phase === 'down') {          // лежит, звёздочки над головой
            y += (r.landY - y) * Math.min(1, dt * 10);
            p = { ...p, eyes: 'closed', mouth: 'o', armF: 'out', armB: 'out', bob: 0, legs: 'fall' };
            if (fxT > 0.35) {
                fxT = 0;
                const vis = rot * dir * Math.PI / 180;
                fx(rnd(['✦', '✧', '★', '💫']), 'star', { dx: Math.sin(vis) * 24 * S, dy: Math.cos(vis) * 24 + 4 });
                SFX.twinkle();
            }
            if (r.t > 1.4) {
                r.phase = 'getup'; r.t = 0; tRot = 0; fxT = 0;
                const hard = r.maxSpeed > 1500;
                sayL(hard ? 'angryHard' : 'afterThrow', 1.8);
            }
            return { p, sx, sy };
        }

        // getup: сидит, потирает ушибленную голову, потом встаёт
        y += (r.landY + 3 * S - y) * Math.min(1, dt * 10);
        const hard = r.maxSpeed > 1500;
        p = { ...p, legs: 'sit', sitDrop: 8, armF: 'cheek', armB: 'back', eyes: hard ? 'closed' : 'down', mouth: 'o', bob: hard ? Math.floor(r.t / 0.16) % 2 : 0 };
        if (hard && fxT > 0.45) { fxT = 0; fx('💧', 'note', { dx: dir * 5 * S, dy: 22 }); }
        if (r.t > 1.7) {
            if (hard) sayL('stillFun', 1.4);
            finishRag(hard ? 'sad' : 'idle');
        }
        return { p, sx, sy };
    }

    // ---------- обновление ----------
    function update(dt) {
        T += dt; animT += dt; fxT += dt;
        const x0 = x, y0 = y;
        if (bubbleTimer > 0) { bubbleTimer -= dt; if (bubbleTimer <= 0) bubble.classList.remove('show'); }

        const blink = (T % 3.3) > 3.15;
        const breathe = Math.floor(T / 0.7) % 2;
        let p = { bob: breathe, legs: 'stand', armF: 'down', armB: 'down', eyes: blink ? 'closed' : 'open', mouth: 'smile', flare: 0, wave: 0.35, armSwing: 0 };
        let tsx = 1, tsy = 1;

        if (portal) updatePortal(dt);
        updatePortalVisuals(dt);
        const canEvent = enabled && !portal && !heist && !paintJob && !rag && state !== 'jump';
        if (canEvent && T > nextStealAt) startHeist();
        else if (canEvent && T > nextPaintAt) startPaint();
        updateProps();
        if (!jump) spinRot = 0;   // сальто прервали (схватили, украла слово) — без застрявшего поворота

        if (rag) {
            const res = updateRag(dt, p);
            p = res.p; tsx = res.sx; tsy = res.sy;
        } else if (heist) {
            const res = updateHeist(dt, p);
            p = res.p; tsx = res.sx; tsy = res.sy;
        } else if (paintJob) {
            const res = updatePaint(dt, p);
            p = res.p; tsx = res.sx; tsy = res.sy;
        } else if (state === 'jump' && jump) {
            const r = platformRect(jump.pi);
            const y1 = r ? r.top : jump.y0;
            if (jump.phase === 'crouch') {
                jump.pt += dt;
                p = { ...p, bob: 1, armF: 'back', armB: 'back', eyes: 'happy' };
                tsx = 1.12; tsy = 0.86;
                if (jump.crouch > 0.2) { tsx = 1.18; tsy = 0.78; p.eyes = 'closed'; }   // сильнее присела — копит силы
                if (jump.pt > (jump.crouch || 0.11)) { jump.phase = 'air'; sqx = 0.85; sqy = 1.2; SFX.jump(); dust(); }
            } else if (jump.phase === 'air') {
                jump.t += dt / jump.dur;
                const t = Math.min(1, jump.t);
                x = jump.x0 + (jump.x1 - jump.x0) * t;
                y = jump.y0 + (y1 - jump.y0) * t - 4 * jump.h * t * (1 - t);
                const rising = t < 0.45;
                p = { ...p, bob: 0, legs: rising ? 'tuck' : 'fall', armF: rising ? 'up' : 'out', armB: rising ? 'up' : 'out', eyes: rising ? 'happy' : 'wide', mouth: rising ? 'open' : 'o' };
                // вытягивается по скорости полёта
                tsx = 0.94; tsy = 1.07;
                if (jump.spin) {
                    // сальто: группировка в середине, вращение с плавным разгоном и торможением
                    const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
                    spinRot = jump.spin * e;
                    p = { ...p, legs: 'tuck', armF: t > 0.15 && t < 0.85 ? 'down' : 'up', armB: t > 0.15 && t < 0.85 ? 'back' : 'up', eyes: 'closed', mouth: 'open' };
                    tsx = 0.92; tsy = 0.92;
                }
                if (t >= 1) {
                    y = y1; jump.phase = 'land'; jump.pt = 0; sqx = 1.2; sqy = 0.8; dust();
                    if (jump.spin) { spinRot = 0; fx('✦', 'star'); fx('✦', 'star', { dx: -4 * S }); }
                }
            } else {
                y = y1;
                jump.pt += dt;
                p = { ...p, bob: 1, armF: 'out', armB: 'out', eyes: 'happy' };
                if (jump.pt > 0.14) {
                    platform = jump.pi;
                    const after = jump.after; jump = null;
                    if (after) after(); else setState('idle', 0.5);
                }
            }
        } else {
            const r = platformRect(platform);
            if (!r) {
                // текущий край пропал или над ним нет места — перепрыгиваем на тот, где есть
                const alt = PIDS.find(i => i !== platform && platformRect(i));
                if (alt != null) jumpTo(alt, x);
                return;
            }
            // Если край сам сдвинулся (прокрутка, смена слова) — едем вместе с ним.
            // Если же Люми оказалась не на его высоте (упала вниз, встала после падения) —
            // не телепортируем, а она запрыгивает туда сама.
            const edgeMoved = lastEdge.pi === platform ? r.top - lastEdge.top : 0;
            lastEdge = { pi: platform, top: r.top };
            if (homeJump) {
                // встала после падения: чуть стоит на месте, потом прыгает наверх
                if (T >= homeJump.at) {
                    const hj = homeJump; homeJump = null;
                    if (jumpTo(hj.pi, hj.x, { after: () => setState(hj.st === 'sad' ? 'sad' : 'idle', 1) })) return;
                }
            } else if (Math.abs(y - r.top) > 16 && Math.abs(edgeMoved) < 1) {
                if (jumpTo(platform, x)) return;
            }
            if (!homeJump) {
                y = r.top;
                if (state !== 'walk' && state !== 'run') x = clampX(r, x);
            }

            switch (state) {
                case 'walk':
                case 'run': {
                    const run = state === 'run';
                    // разгон и плавное торможение у цели вместо рывка
                    const remaining = Math.abs(walkTarget - x);
                    const want = walkSpeed * Math.min(1, remaining / 28 + 0.12);
                    const prevSpeed = curSpeed;
                    curSpeed += (want - curSpeed) * Math.min(1, dt * 5);
                    x += dir * curSpeed * dt;
                    // фаза шага от пройденного пути — ноги не «скользят»
                    walkPhase += curSpeed * dt * (run ? 0.13 : 0.17);
                    const ph = walkPhase;
                    p = { ...p, legs: 'walk', phase: ph, armSwing: Math.sin(ph) * (run ? 3 : 1.5), bob: Math.abs(Math.sin(ph)) > 0.7 ? 1 : 0, mouth: run ? 'open' : 'smile' };
                    // наклон вперёд по скорости + отклик на ускорение
                    leanT = (curSpeed / walkSpeed) * (run ? 9 : 4) + (curSpeed - prevSpeed) / Math.max(dt, 1e-3) * 0.03;
                    y -= Math.abs(Math.sin(ph)) * (run ? 2.5 : 1);
                    if (run) { p.armF = 'out'; p.armB = 'back'; if (fxT > 0.18) { fxT = 0; fx('▪', 'dust left', { dx: -dir * 5 * S, dy: 1 }); } }
                    if ((dir > 0 && x >= walkTarget) || (dir < 0 && x <= walkTarget) || remaining < 0.5) {
                        x = walkTarget;
                        sqx = run ? 1.12 : 1.05; sqy = run ? 0.88 : 0.95;
                        leanT = run ? -5 : -2;           // по инерции чуть отклоняется назад
                        setState('idle', 0.8 + Math.random());
                    }
                    break;
                }
                case 'wave':
                    p = { ...p, armF: Math.floor(animT / 0.18) % 2 ? 'wave1' : 'wave2', mouth: 'open', eyes: blink ? 'closed' : 'happy' };
                    break;
                case 'read':
                    p = { ...p, armF: 'book', armB: 'hip', prop: 'book', eyes: blink ? 'closed' : 'down' };
                    if (fxT > 1.4) { fxT = 0; fx('✧', 'star', { dy: 18 }); }
                    break;
                case 'sing': {
                    const beatN = Math.floor(animT / 0.28), open = beatN % 2;
                    if (open && beatN !== flipT) { flipT = beatN; SFX.singNote(beatN >> 1, currentWord()); }   // поёт слово нотами
                    p = { ...p, armF: 'mic', prop: 'mic', armB: open ? 'out' : 'down', mouth: open ? 'open' : 'smile', eyes: 'closed', wave: 1 };
                    if (Math.floor(animT / 0.56) % 2) dir = dir; // лёгкое покачивание
                    tsx = 1 + Math.sin(animT * 6) * 0.03;
                    if (fxT > 0.45) { fxT = 0; fx(Math.random() < 0.5 ? '♪' : '♫', 'note'); }
                    break;
                }
                case 'dance': {
                    const beat = Math.floor(animT / 0.32);
                    if (beat !== flipT) { flipT = beat; dir = -dir; }
                    const hop = Math.abs(Math.sin(animT * Math.PI / 0.32));
                    y -= hop * 7;
                    p = { ...p, armF: beat % 2 ? 'up' : 'out', armB: beat % 2 ? 'out' : 'up', legs: hop > 0.4 ? 'tuck' : 'stand', mouth: 'open', eyes: 'happy', wave: 0.9 };
                    if (fxT > 0.5) { fxT = 0; fx('✦', 'star'); }
                    break;
                }
                case 'twirl': {
                    const k = Math.floor(animT / 0.12);
                    if (k !== flipT) { flipT = k; dir = -dir; }
                    p = { ...p, armF: 'out', armB: 'out', eyes: 'closed', mouth: 'open', flare: 1, wave: 1.4, hairX: -1.6, hairY: 0.4 };
                    tsx = 0.85 + Math.abs(Math.cos(animT * Math.PI / 0.12)) * 0.15;
                    if (fxT > 0.25) { fxT = 0; fx('✧', 'star', { dx: (Math.random() - 0.5) * 16 * S }); }
                    break;
                }
                case 'stretch': {
                    const up = animT > 0.3 && animT < 1.4;
                    p = { ...p, armF: up ? 'up' : 'down', armB: up ? 'up' : 'down', eyes: 'closed', mouth: up ? 'o' : 'smile', bob: 0 };
                    if (up) tsy = 1.06;
                    if (animT > 0.5 && animT - dt <= 0.5) sayL('stretch', 1.2);
                    break;
                }
                case 'look': {
                    if (animT > 0.5 && animT - dt <= 0.5) { dir = -dir; fx('?', 'note'); }
                    if (animT > 1.1 && animT - dt <= 1.1) dir = -dir;
                    p = { ...p, armF: 'cheek', eyes: 'wide' };
                    break;
                }
                case 'think':
                    p = { ...p, armF: 'cheek', armB: 'hip', eyes: 'down', mouth: 'o' };
                    if (animT > 1.6 && animT - dt <= 1.6) { fx('💡', 'idea'); SFX.idea(); sayL('aha', 1.2); }
                    break;
                case 'sit':
                case 'sleep': {
                    const sleeping = state === 'sleep';
                    p = { ...p, legs: 'sit', sitDrop: 8, swing: sleeping ? 0 : Math.sin(animT * 4) * 1.5, armF: 'down', armB: 'back', eyes: sleeping ? 'closed' : (blink ? 'closed' : 'open'), bob: sleeping ? Math.floor(animT / 1.2) % 2 : 0 };
                    if (sleeping && fxT > 0.9) { fxT = 0; fx('z', 'zzz'); SFX.snore(); }
                    break;
                }
                case 'sneeze': {
                    // набирает воздух (отклоняется назад) → «Hatschi!» с отдачей вперёд
                    const at = tm => animT >= tm && animT - dt < tm;
                    if (at(0.01)) sayL('sneeze1', 1);
                    if (animT < 1.0) {
                        p = { ...p, eyes: 'closed', mouth: 'o', armF: 'cheek', bob: 0 };
                        leanT = -7 * animT; tsy = 1 + animT * 0.05;
                    } else {
                        if (at(1.0)) {
                            sayL('sneeze2', 1); SFX.sneeze();
                            sqx = 1.25; sqy = 0.8; leanT = 16; skFv += 6;
                            fx('💨', 'note', { dx: dir * 9 * S, dy: 22 });
                        }
                        p = { ...p, eyes: animT < 1.5 ? 'closed' : 'happy', mouth: 'open', armF: 'down', wave: 1.2 };
                        if (at(1.6)) sayL('sneeze3', 1.2);
                    }
                    break;
                }
                case 'hiccup': {
                    // икает: короткие подпрыгивания с «hic!»
                    const k = Math.floor(animT / 0.65), ph = (animT % 0.65) / 0.65;
                    if (ph < dt / 0.65 + 1e-6 && k < 4) { sayL('hic', 0.5); SFX.hop(); sqx = 0.85; sqy = 1.18; }
                    y -= Math.max(0, Math.sin(ph * Math.PI * 3)) * (ph < 0.33 ? 6 : 0);
                    p = { ...p, eyes: ph < 0.3 ? 'wide' : 'open', mouth: 'o', armF: 'cheek' };
                    break;
                }
                case 'sad':
                    p = { ...p, armF: 'cheek', armB: 'back', eyes: 'down', mouth: 'o', bob: 1, wave: 0.15 };
                    if (fxT > 0.9) { fxT = 0; fx('💧', 'note', { dx: 2 * S, dy: 30 }); }
                    break;
                case 'cheer': {
                    const hop = Math.abs(Math.sin(animT * Math.PI / 0.35));
                    y -= hop * 9;
                    p = { ...p, armF: 'up', armB: 'up', legs: hop > 0.3 ? 'tuck' : 'stand', mouth: 'open', eyes: 'happy' };
                    break;
                }
            }

            // в простое замечает курсор: поворачивается к нему, а если он совсем рядом — удивляется и машет
            if (state === 'idle') {
                const fxw = x + CX * S, dxC = cursor.x - fxw, dyC = cursor.y - (y - 15 * S);
                const near = Math.abs(dxC) < 260 && Math.abs(dyC) < 220 && T - cursor.t < 2.5;
                if (near) {
                    const nd = dxC >= 0 ? 1 : -1;
                    if (nd !== dir && Math.abs(dxC) > 12) { dir = nd; sqx = 0.85; sqy = 1.05; }
                    p.eyes = Math.hypot(dxC, dyC) < 80 ? 'wide' : p.eyes;
                    if (T - lastHello > 25) { lastHello = T; setState('wave', 1.4); sayL('cursorHi', 1.4); }
                }
            }
            if (hover && !['sleep', 'sit'].includes(state)) { p.eyes = 'happy'; p.blush = true; }

            timer -= dt;
            if (timer <= 0) {
                if (state === 'sit' && Math.random() < 0.45) setState('sleep', 4 + Math.random() * 3);
                else if (state === 'sleep') { setState('stretch', 1.6); }
                else pickNext();
            }
        }

        // скорость → ветер для волос и юбки
        if (dt > 0) {
            vx += ((x - x0) / dt - vx) * 0.35;
            vy += ((y - y0) / dt - vy) * 0.35;
        }
        const speed = Math.abs(vx);
        // «поток» в системе координат спрайта: гравитация + встречный воздух, с учётом поворота
        const freeBody = rag && (rag.phase === 'held' || rag.phase === 'fly');
        const visDeg = freeBody ? rag.theta : (rot + lean + spinRot) * dir;
        const va = visDeg * Math.PI / 180, ca = Math.cos(va), sa = Math.sin(va);
        const wx = -vx * 0.0032, wy = 1 - vy * 0.0032;
        const lx = dir * (wx * ca + wy * sa), ly = -wx * sa + wy * ca;
        if (p.hairX == null) { p.hairX = lx - 0.22; p.hairY = ly; }
        p.wind = -Math.min(1, speed / 110);
        p.flare = Math.max(p.flare, clamp(vy / 160, 0, 1), Math.min(0.3, speed / 350), vy < -40 ? 0.15 : 0);
        p.wave = Math.max(p.wave, Math.min(1.5, Math.hypot(vx, vy) / 120));

        // пружина юбки: тянется к потоку с запаздыванием и перехлёстом
        if (dt > 0) {
            const tx = lx * 0.85 + (p.skirtPush || 0), ty = ly;
            skV.x += ((tx - skD.x) * 140 - skV.x * 9) * dt;
            skV.y += ((ty - skD.y) * 140 - skV.y * 9) * dt;
            skD.x += skV.x * dt; skD.y += skV.y * dt;
            skFv += ((p.flare - skF) * 110 - skFv * 7) * dt;
            skF += skFv * dt;
        }
        p.sk = { dx: skD.x, dy: skD.y, f: skF };
        p.T = T;
        pose = p;

        // пружинное сжатие/растяжение: после удара о землю Люми слегка «пружинит»
        if (dt > 0) {
            sqVx += ((tsx - sqx) * 260 - sqVx * 15) * dt; sqx += sqVx * dt;
            sqVy += ((tsy - sqy) * 260 - sqVy * 15) * dt; sqy += sqVy * dt;
            sqx = clamp(sqx, 0.6, 1.4); sqy = clamp(sqy, 0.6, 1.4);
        }
        rot += (tRot - rot) * Math.min(1, dt * 12);
        lean += (leanT - lean) * Math.min(1, dt * 7);
        leanT *= Math.pow(0.02, dt);   // наклон сам затухает, если его не поддерживают
    }

    function render() {
        draw(pose);
        const img = ctx.createImageData(W, H);
        for (let yy = 0; yy < H; yy++) for (let xx = 0; xx < W; xx++) {
            const c = g[yy][xx];
            if (!c) continue;
            const i = (yy * W + xx) * 4;
            let rgb = look.hair === 'rainbow' && RAINBOW[c];
            if (rgb) {
                // радужные волосы: оттенок бежит вниз по прядям и переливается со временем
                const hue = (T * 120 - yy * 11 - xx * 4) % 360;
                rgb = hsl(hue < 0 ? hue + 360 : hue, rgb[0], rgb[1]);
            } else rgb = HEX[c];
            img.data[i] = rgb[0]; img.data[i + 1] = rgb[1]; img.data[i + 2] = rgb[2];
            img.data[i + 3] = 255;
        }
        ctx.putImageData(img, 0, 0);

        const bw = bubble.offsetWidth, vp = viewport();
        if (rag && (rag.phase === 'held' || rag.phase === 'fly')) {
            // свободное тело: крутим вокруг точки захвата (или центра масс в полёте)
            const a = rag.anchor;
            const wx = rag.phase === 'held' ? mouse.x : rag.com.x;
            const wy = rag.phase === 'held' ? mouse.y : rag.com.y;
            canvas.style.transformOrigin = `${a.ax}px ${a.ay}px`;
            canvas.style.transform = `translate(${(wx - a.ax).toFixed(1)}px, ${(wy - a.ay).toFixed(1)}px) rotate(${rag.theta.toFixed(1)}deg) scale(${(dir * sqx).toFixed(3)}, ${sqy.toFixed(3)})`;
            const bl = clamp(rag.com.x - bw / 2, vp.l + 4, vp.r - bw - 4);
            bubble.style.transform = `translate(${Math.round(bl)}px, ${Math.round(rag.com.y - 24 * S - bubble.offsetHeight)}px)`;
            if (!press) {
                hit.style.transform = `translate(${rag.com.x - 10 * S}px, ${rag.com.y - 16 * S}px)`;
                hit.style.width = 20 * S + 'px';
                hit.style.height = (M.h + 2) * S + 'px';
            }
            return;
        }
        drawPortalVisuals();
        const sx = Math.round(x), sy = Math.round(y - FOOT * S);
        if (portal && pscale < 0.999) {
            // Появление/уход: масштабируем вокруг центра тела, а сам центр ведём из центра портала
            // к настоящему положению (при pscale = 0 она ровно в середине портала, при 1 — на своём месте).
            const ox = CX * S + S / 2, oy = comY() * S;
            const bodyX = x + ox, bodyY = y - FOOT * S + oy;
            const k = pscale, pc = portal.vis;
            const tx = pc.cx + (bodyX - pc.cx) * k, ty = pc.cy + (bodyY - pc.cy) * k;
            canvas.style.transformOrigin = `${ox}px ${oy}px`;
            canvas.style.transform = `translate(${(tx - ox).toFixed(1)}px, ${(ty - oy).toFixed(1)}px) scale(${(dir * sqx * k).toFixed(3)}, ${(sqy * k).toFixed(3)}) rotate(${(rot + lean + spinRot).toFixed(1)}deg)`;
        } else {
            canvas.style.transformOrigin = `${CX * S + S / 2}px ${FOOT * S}px`;
            canvas.style.transform = `translate(${sx}px, ${sy}px) scale(${(dir * sqx).toFixed(3)}, ${sqy.toFixed(3)}) rotate(${(rot + lean + spinRot).toFixed(1)}deg)`;
        }
        const bl = clamp(sx + CX * S - bw / 2, vp.l + 4, vp.r - bw - 4);
        const lying = Math.abs(rot) > 45;
        bubble.style.transform = `translate(${Math.round(bl)}px, ${sy + (lying ? FOOT - 12 : HEAD_TOP - 2) * S - bubble.offsetHeight}px)`;
        // зона клика — только по самой Люми (с запасом, когда она убегает с добычей)
        const pad = heist ? 4 : 0;
        hit.style.transform = `translate(${sx + (CX - 7 - pad) * S}px, ${sy + (HEAD_TOP + (pose.sitDrop ? M.sit : 0) - pad * 2) * S}px)`;
        hit.style.width = (15 + pad * 2) * S + 'px';
        hit.style.height = (M.h + 1 + pad * 3) * S + 'px';
    }

    function loop(t) {
        if (!alive) return;
        requestAnimationFrame(loop);
        platFrame++;                                         // новый кадр — края платформ замеряем заново
        if (document.hidden) { lastTime = t; return; }
        if (!enabled && !portal) { lastTime = t; return; }   // маскот выключен — ничего не считаем
        const dt = Math.min(0.05, (t - (lastTime || t)) / 1000) * timeScale;
        lastTime = t;
        update(dt);
        render();
    }

    // убрать виджет со страницы целиком: слово вернуть, краску стереть, подписки снять
    function destroy() {
        if (!alive) return;
        alive = false;
        if (heist) { returnWord(); heist = null; }
        clearPaint();
        AUD.music(null);
        timers.forEach(clearInterval);
        offs.forEach(off => off());
        document.body.classList.remove('lumi-dragging', 'lumi-wiping');
        if (host) host.remove();
        ready = false;
    }

    // Объект управления; src/api.js выставляет его наружу как window.Lumi.
    // До появления на странице (DOMContentLoaded) команды, которым нужна сцена, молча пропускаются.
    const live = fn => (...a) => (ready && alive ? fn(...a) : undefined);
    const LOOK_KEYS = { who: BODIES, hair: HAIR_COLORS, style: HAIRSTYLES, outfit: OUTFITS, color: OUTFIT_COLORS, lang: LANG.LANGS };
    const control = {
        right: () => reactRight(),
        wrong: () => reactWrong(),
        word: (w, tr, quiet) => setWord(w, tr, quiet),
        // act('sit') / act('twirl') и т.п. — удобно для отладки из консоли
        act: live((s, t) => { if (!heist && !rag && !paintJob) setState(s, t || 3); }),
        steal: () => { if (!heist && !rag) nextStealAt = T; },    // украсть слово прямо сейчас
        paint: () => { if (!heist && !rag) nextPaintAt = T; },    // закрасить экран прямо сейчас
        summon: live(() => summon()),
        dismiss: live(() => dismiss()),
        say: live((text, sec, mood) => say(String(text), sec || 2, mood)),
        sayKey: live((key, sec) => sayL(key, sec)),
        // примерить вид/язык; save = true — запомнить в браузере посетителя
        look: live((o, save) => {
            for (const k in o || {}) if (LOOK_KEYS[k] && LOOK_KEYS[k][o[k]]) look[k] = o[k];
            applyLook(!!save); if (stylePanel) fillStylePanel(); updateTitles(); restyled();
        }),
        calm: on => { calm = !!on; },                             // без случайных выходок: стоит и смотрит
        speed: k => { timeScale = k > 0 ? k : 1; },               // ускорить/замедлить её время
        quiet: () => { rates.steal = 0; rates.paint = 0; nextStealAt = nextPaintAt = Infinity; },   // без краж и покраски
        info: () => ({
            ready, state, enabled, portal: !!portal, heist: heist && heist.phase, rag: rag && rag.phase,
            paint: paintJob && paintJob.phase, paintLeft, sponge: !!sponge, jump: !!jump, look: { ...look }
        }),
        destroy
    };
    if (document.readyState === 'loading') on(document, 'DOMContentLoaded', init);
    else init();
    return control;
};

// ===== src/api.js =====
// window.Lumi — внешнее управление виджетом.
//   Lumi.right() / Lumi.wrong()   — правильный / неправильный ответ: радуется или грустит
//   Lumi.word('Haus', 'дом')      — новое слово: прыгает к нему, читает и поёт его
//                                   (третий аргумент true — запомнить слово без прыжка)
//   Lumi.audio                    — звук: setMuted(bool), isMuted(), unlock(), sfx.<эффект>()
//   Lumi.say('Привет!')           — сказать что угодно
//   Lumi.summon() / Lumi.dismiss() — выйти из портала / уйти в портал
//   Lumi.start({...})             — запустить вручную (при data-autostart="false")
//   Lumi.destroy()                — убрать с страницы
// Команды, вызванные до start(), запоминаются и выполняются после запуска.
(function () {
    let core = null;
    const queue = [];
    const METHODS = ['right', 'wrong', 'word', 'act', 'steal', 'paint', 'summon', 'dismiss', 'say', 'sayKey', 'look', 'calm', 'speed', 'quiet'];

    const Lumi = {
        version: LUMI.version,
        audio: LUMI.audio,
        start(cfg) {
            if (core) return Lumi;
            if (cfg) LUMI.cfg = LUMI.readConfig(cfg);
            core = LUMI.startCore(LUMI.cfg);
            queue.splice(0).forEach(([m, a]) => core[m](...a));
            return Lumi;
        },
        destroy() {
            if (core) core.destroy();
            core = null;
        },
        info: () => (core ? core.info() : { ready: false }),
        get config() { return { ...LUMI.cfg }; }
    };
    METHODS.forEach(m => {
        Lumi[m] = (...a) => {
            if (core) core[m](...a);
            else queue.push([m, a]);
            return Lumi;
        };
    });

    window.Lumi = Lumi;
    if (LUMI.cfg.autostart) Lumi.start();
})();
})();
