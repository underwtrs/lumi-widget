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
