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
