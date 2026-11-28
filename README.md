# Люми — пиксельный маскот для любого сайта

Люми живёт на сайте: гуляет по краям блоков, машет курсору, читает и поёт слова,
крадёт слова со страницы (поймай её кликом!), красит стену валиком (сотри губкой),
радуется правильным ответам и грустит из-за ошибок. Её можно схватить мышкой за голову
или ножку и бросить. Есть меню внешнего вида (волосы, причёска, одежда, взрослая версия — Лия),
четыре языка (en / de / uk / ru) и синтезированные звуки без единого аудиофайла.

Один файл `lumi.js`, без зависимостей. Стили изолированы в Shadow DOM: CSS сайта не ломает виджет,
а виджет не трогает CSS сайта.

## Подключение

Перед `</body>`:

```html
<script src="https://underwtrs.github.io/lumi-widget/lumi.js" data-lang="ru"></script>
```

(Или скопируйте `lumi.js` к себе на сайт и подключите локально.)

По умолчанию Люми гуляет по нижнему краю окна. Чтобы она ходила по верху ваших блоков,
перечислите их CSS-селекторы через `|` — по каждому берётся первый видимый элемент:

```html
<script src=".../lumi.js" data-platforms="header|.card|.quiz" data-lang="ru"></script>
```

## Реакции на события сайта

Без кода — атрибутом на кнопках:

```html
<button data-lumi="right">Верно</button>
<button data-lumi="wrong">Неверно</button>
```

Из JavaScript:

```js
Lumi.right();                 // правильный ответ: прыгает и радуется
Lumi.wrong();                 // ошибка: грустит
Lumi.word('Haus', 'дом');     // новое слово: прыгает к нему; потом читает его в книжке и поёт
Lumi.say('Привет! ✨');        // сказать что угодно
```

## Настройки

Задаются data-атрибутами на теге `<script>`, объектом `window.LumiConfig` до подключения
или в `Lumi.start({...})` (при `data-autostart="false"`).

| data-атрибут | В `LumiConfig` | По умолчанию | Что делает |
|---|---|---|---|
| `data-platforms` | `platforms: ['header', '.card']` | — | Блоки, по верху которых она гуляет |
| `data-floor` | `floor` | `true` | Гулять ещё и по низу окна (без платформ — всегда) |
| `data-lang` | `lang` | `en` | Язык реплик и меню: `en`, `de`, `uk`, `ru` |
| `data-look` | `look` | — | Вид по умолчанию, JSON: `{"who":"adult","hair":"pink","style":"bob","outfit":"hoodie","color":"red"}` |
| `data-steal` | `steal` | `1` | Сколько раз в минуту крадёт слово (`0` — никогда) |
| `data-paint` | `paint` | `0.2` | Сколько раз в минуту красит экран (`0` — никогда) |
| `data-steal-from` | `stealFrom` | `body` | Откуда можно красть слова |
| `data-steal-ignore` | `stealIgnore` | — | Откуда нельзя; плюс всё с атрибутом `data-lumi-ignore` |
| `data-flee-seconds` | `fleeSeconds` | `45` | Через сколько секунд сама вернёт украденное |
| `data-sound` | `sound` | `true` | Звуки |
| `data-volume` | `volume` | `0.5` | Громкость, 0…1 |
| `data-music` | `music` | `true` | Музыка во время кражи и погони |
| `data-music-volume` | `musicVolume` | `0.35` | Громкость музыки, 0…1 |
| `data-customize` | `customize` | `true` | Кнопка меню внешнего вида |
| `data-toggle` | `toggle` | `true` | Кнопка-портал «включить / выключить» |
| `data-enabled` | `enabled` | `true` | Включена ли при первом визите |
| `data-z-index` | `zIndex` | `2147483000` | Слой поверх сайта |
| `data-storage-prefix` | `storagePrefix` | `lumi:` | Префикс ключей в `localStorage` |
| `data-autostart` | `autostart` | `true` | `false` — ждать `Lumi.start()` |

Варианты вида: `who` — `kid` (Люми) / `adult` (Лия); `hair` — `rainbow`, `sky`, `pink`, `lilac`,
`blonde`, `silver`, `ink`, `cherry`, `mint`, `copper`; `style` — `long`, `ponytail`, `bob`, `buns`, `braid`;
`outfit` — `sailor`, `hoodie`, `dress`, `sweater`; `color` — `navy`, `sky`, `red`, `pink`, `green`,
`purple`, `orange`, `black`.

Что посетитель выбрал сам (вид, язык, звук, частоты, включена ли она) запоминается в его браузере
и важнее настроек по умолчанию.

## Все команды

| Команда | Что делает |
|---|---|
| `Lumi.right()` / `Lumi.wrong()` | Радуется / грустит |
| `Lumi.word(слово, перевод, тихо)` | Сообщить новое слово (`тихо = true` — без прыжка к нему) |
| `Lumi.audio` | Звук: `setMuted(true)`, `isMuted()`, `unlock()`, `sfx.jingle()`… |
| `Lumi.say(текст, секунды)` | Реплика в облачке |
| `Lumi.act('dance', 3)` | Действие: `dance`, `twirl`, `sit`, `sleep`, `wave`, `cheer`, `sad`, `think`, `sneeze`, `hiccup`, `stretch`, `read`, `sing`… |
| `Lumi.steal()` / `Lumi.paint()` | Украсть слово / покрасить прямо сейчас |
| `Lumi.summon()` / `Lumi.dismiss()` | Выйти из портала / уйти в портал |
| `Lumi.look({hair: 'pink'}, save)` | Сменить вид (`save = true` — запомнить) |
| `Lumi.quiet()` | Без краж и покраски до перезагрузки |
| `Lumi.calm(true)` | Без случайных выходок |
| `Lumi.speed(2)` | Ускорить / замедлить её время |
| `Lumi.info()` | Текущее состояние |
| `Lumi.start(cfg)` / `Lumi.destroy()` | Запустить вручную / убрать со страницы |

## Важно

- Кража слова ненадолго оборачивает слово на странице в `<span>` и потом возвращает всё как было.
  На сайтах, где разметку держит React/Vue, отключите кражу (`data-steal="0"`) или ограничьте её
  (`data-steal-from`, `data-lumi-ignore`).
- Звук браузер включает только после первого клика или нажатия клавиши на странице.
- При `prefers-reduced-motion` эффекты-частицы не показываются.

## Разработка

Исходники — в `src/`, собранный файл — `lumi.js`. После правок:

```
python build.py
```

Демо — `index.html` (локально: `python -m http.server` и открыть `http://localhost:8000`).
