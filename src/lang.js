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
