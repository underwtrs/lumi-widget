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
