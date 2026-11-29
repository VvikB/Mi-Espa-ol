# MI ESPAÑOL MAX — обязательная преемственность и контрольная точка
Дата исходной проверки: 2026-11-22. Следующая кодовая контрольная точка: 2026-11-23. Документ преемственности; не доказательство готового релиза.

## Команда нового чата
**MI ESPAÑOL MAX. Прочитай `VvikB/Mi-Espa-ol/PROJECT_CONTINUITY.md`, проверь актуальный Git HEAD и продолжай существующие HTML + Expo с подтверждённой точки, не теряя прогресс.**

## Проверенное состояние
- Рабочая ветка: `r7-adaptive-learning`; HEAD до этой документальной записи: `929f7cbed7888e8d7b58f1d0e38d9a1f884a9c34` (2026-11-22).
- Историческая исправленная база R6: `r6-a1-lessons`, `3cf51d31fe542e868fb55b8ab0ba5a29eacf2940`. R7 на 73 коммита впереди R6 на момент сверки.
- Основа R7: `docs/r7/STATUS.md`, `docs/r7/DUAL_PLATFORM_CHECKPOINT.md`, `docs/r7/AUDIO_AND_NAVIGATION.md`; обязательны `AGENTS.md`, MASTER SPECIFICATION v3.0.
- В коде R7: отдельный HTML preview, Expo с шестью A1 уроками/120 заданиями, 483 словарными записями, 73 таблицами; все 16 оригинальных грамматических WebP связаны статическими `require` в `mobile/originals.js`, просмотрщик `mobile/OriginalViewer.js`. Наличие кода не равно пользовательской приёмке.
- Пользователь ранее сообщил, что обе версии запускались; это не проверка последнего обновления просмотрщика. В Expo звук ранее не работал. Пять текстовых нижних вкладок намеренно сохраняются.
- `docs/CURRENT_STATUS.md` и `docs/NEXT_ACTIONS.md` исправлены 2026-11-23 и указывают на R7; `docs/r7/STATUS.md` хранит детальную историю.
- GitHub репозиторий PUBLIC: запрещено сохранять личную историю занятий, пользовательские экспорты/бэкапы, ключи, материалы без прав. Полный secret scan и независимый security audit НЕ выполнялись.

## Открытые проверки и следующий разрешённый пакет
- CI R7, установка Expo/Metro после `expo-image`, визуальное масштабирование GRAMMAR-01/06/16, реальный offline iPhone, звук TTS и HTML-переходы; всё отмечать как UNVERIFIED, пока нет доказательств.
- Проверить сохранение R6 и Expo данных, сделать безопасный импорт/merge с явным согласием и rollback; не сбрасывать SQLite/Expo Go и не заменять R6 исходные данные.
- Не считать R7 автоматическим завершением исторических 15 продуктовых проходов; численность остатка без документов UNKNOWN.
- Следующий рабочий шаг: R7 dual-platform QA и безразрушительное восстановление резервных копий; затем обновить устаревшие навигационные документы.

## Контрольная точка 2026-11-23 — следующий пакет
- Новый `mobile/restore-preview.js` выполняет только read-only preflight native R7 JSON backup, SHA-256 validation и сравнение namespaces; **не пишет**, **не импортирует**, **не решает конфликты автоматически**. В UI пока не подключён.
- Добавлен `tests/native-restore-preview.test.cjs` (5 сценариев), подключён к `.github/workflows/r7-preview.yml`; файлы повторно прочитаны через GitHub.
- Коммиты: `b6bd0f9` код, `f9599bc` тесты, `2a23bc3` CI, `105e1af` NEXT_ACTIONS. **Node test PASS, Expo bundle, GitHub Actions PASS, iPhone/browser QA — НЕ подтверждены**. Локальный clone заблокирован DNS в среде исполнения.
- Первое следующее действие — выполнить CI и реальные Web/iPhone QA, подтвердить две личные резервные копии. Только затем проектировать и включать безопасную запись/импорт с подтверждением и rollback. Не засчитывать этот частичный кодовый пакет за завершённый продуктовый проход из 15.

## Контрольная точка 2026-11-23 — shared daily-learning increment
- Общий модуль `src/adaptive/core.js`: `dayProgress` показывает **фактические** минуты, словарную практику, объективные ответы и разницу с рекомендованным временем. План не засчитывается как выполненное обучение; самопроверка речи не становится объективной оценкой.
- `dailyPlan`: уникализирует due-пункты по ID, пропускает неподходящие по времени длинные задания, не блокируя более короткие; учёт оставшихся повторений не теряет информацию.
- HTML: `src/adaptive/web.js` показывает сегодняшний план/факт; Expo: `mobile/App.js` показывает те же показатели на вкладке «Сегодня». Оригиналы, словарь, уроки, ключи состояния и существующие оценки не менялись.
- Добавлено 4 новых регрессионных сценария в `tests/adaptive-core.test.cjs` (план/факт, самопроверка, 0 минут, выбор повторений, дубли). Исходная конфигурация GitHub Actions уже включает этот тестовый файл.
- Коммиты: `921145b` shared core, `8f11b18` тесты, `ff0f239` HTML, `c7d0d36` Expo.
- Подтверждено: запись и повторное чтение кода через GitHub. НЕ подтверждено: Node test PASS, browser runtime, iOS bundle, устройство, OWNER acceptance; connector вернул пустые статусы и workflow runs, а прямой доступ контейнера к GitHub DNS недоступен.
- Следующий gate: прогон Node тестов + сборки HTML/Expo с логами; тесты на физическом iPhone (звук, оригиналы, накопленный прогресс), две сохранённые приватные резервные копии; затем безопасный импорт. Не засчитывать этот пакет как закрытый из 15 до QA.
 
## Новый утверждённый пакет — Premium Academy VISUAL-01 (2026-11-30)
- Пользователь утвердил преобразование Mi Español R7 в самостоятельную премиальную языковую академию с использованием удачных UX-подходов FORGE, **без** переноса его проблем, без изменения учебной модели. План визуального преобразования — 4–6 содержательных проходов, пересекающихся с основным A1–B2 roadmap, не автоматически дополнительных.
- Правила дизайна, 6 шагов, ограничения и QA: `docs/r7/PREMIUM_VISUAL_01.md`. FORGE `feature/free-classic-r1-rc` использован как технологический ориентир, а не как источник файлов/ассетов.
- В коде `src/design/premium-tokens.json` задаёт новые цвета, радиусы и отступы. Expo `mobile/App.js` использует токены и новый учебный hero на вкладке «Сегодня» (реальное время, повторения, действие продолжения урока). Web `src/adaptive/web.js` обновляет только отдельный R7 cockpit, сохраняя оригинальный R6 интерфейс и StateStore.
- Код/контракты сохранены через GitHub: `4048893` design specification; `d0bd3f0` tokens; `07e438f` Expo; `588baca` Web; `48fb384` visual tests; `68168fa` CI test wiring.
- Файлы повторно прочитаны через GitHub, общая JSON-палитра прочитана. **НЕ подтверждены**: зеленый CI, Expo iOS bundle, HTML browser QA, iPhone визуальная/функциональная приёмка, контраст динамических шрифтов. Не считать VISUAL-01 завершённым продуктовым проходом до приёмки.
- Следующие действия: запустить `node --test tests/premium-visual.test.cjs` и полный R7 test workflow, собрать HTML и Expo, визуально проверить 5 текстовых вкладок, длинные подписи, сохранённые уроки, 16 оригинальных листов, звук, локальный прогресс и экспорт. Затем VISUAL-02 — уроки/учебный маршрут на обеих платформах.

## Утверждение 2026-11-30 — CROSS-PROJECT LEARNING SYSTEM v1.0
- Пользователь утвердил объединение полезных подходов FORGE, B.E.S.T., TEMPORIQ, NUMERIA и MAX Project Hub для эффективного обучения.
- Каноническое дополнение к MASTER SPECIFICATION v3.0: docs/r7/CROSS_PROJECT_LEARNING_SYSTEM_V1.md (реестр переносов, обучение, 6 пакетов, QA, handoff Codex).
- Утверждена спецификация и направление, НЕ реализация всех новых возможностей. A1–B2, HTML/Expo, оригиналы и прогресс сохраняются.
- Следующий пакет: проверить VISUAL-01 на CI, в браузере и iPhone; затем LEARN-02 — обучение на реальных уроках A1 с обратной связью, без выдуманного B1–B2.
- Официальный остаток исторических 15 проходов UNKNOWN; 6 пакетов Premium Academy перекрывают основной курс, не прибавляются автоматически.

## LEARN-02: кодовый checkpoint 2026-11-30 — приёмка открыта
- В рамках утверждённой `docs/r7/CROSS_PROJECT_LEARNING_SYSTEM_V1.md` добавлен реальный учебный маршрут A1–B2: `mobile/journey.js` (read-only: A1 actual lessons, A2–B2 unpublished), Expo `mobile/App.js` (плитки уровней, статус урока, сохранённая точка продолжения), HTML `src/adaptive/web.js` (список реальных уроков R6 и переходы через LessonUI).
- Тесты `tests/native-journey.test.cjs` и добавленные проверки `tests/premium-visual.test.cjs` подключены к workflow R7. Подробная контрольная точка: `docs/r7/LEARN_02_CHECKPOINT.md`.
- Коммиты: `7030edd` модуль; `b337f41` тесты; `edf0075` Expo; `f9ff7e4` HTML; `bc756e0` визуальные контракты; `25403f3` CI; `6828266` checkpoint.
- Source readback из GitHub подтверждён. **Node tests/CI/browser/iPhone/owner approval НЕ подтверждены**: доступ к контейнерному GitHub DNS отсутствует, а результат push-workflow не получен. Это НЕ закрытый продуктовый проход.
- Следующее: реальные Node/Expo/HTML проверки и iPhone screenshot QA, затем улучшать учебный сценарий «объяснение → применение → проверка → обратная связь», не ломая оригиналы и историю.

## LEARN-02 — педагогическая обратная связь 2026-11-30
- Добавлена чистая логика `mobile/feedback.js`: объясняет результат по каноническому заданию; не показывает эталон как объективно проверенный при неподтверждённом аудировании, не оценивает автоматически свободную речь и письмо. Ошибки направляют на повторение, правильный ответ сопровождается исходным объяснением.
- В `mobile/App.js` новое объяснение выводится в уроке; изменение ответа сбрасывает устаревшую оценку. Существующий `learning.assess`, локальная схема, R6, оригиналы и 5 текстовых вкладок не менялись.
- Тесты: `tests/native-feedback.test.cjs` и дополнительные контракты `tests/premium-visual.test.cjs`, подключены к CI. Детали и коммиты — `docs/r7/LEARN_02_CHECKPOINT.md`.
- GitHub сохранение и повторное чтение необходимо подтвердить после этого checkpoint. Никакого Node-test/CI/browser/iPhone/OWNER PASS пока не заявлять; попытка `git ls-remote` в контейнере снова завершилась DNS error. LEARN-02 и VISUAL-01 не считаются закрытыми проходами.
- Следующий шаг: локальный запуск всех тестов и сборок через Codex/на Mac, реальная проверка iPhone и HTML, затем развитие объяснений и проверки понимания на обоих клиентах.

## LEARN-02 latest QA hardening — 2026-11-30
- Fixed `src/adaptive/web.js` strict-mode ReferenceError after writing available minutes/manual study: removed unbound `state` assignment; StateStore readback remains.
- New runnable VM test `tests/web-study-save.test.cjs` and additional `tests/native-journey.test.cjs` review-warning scenario; CI R7 workflow includes both.
- `mobile/journey.js` exposes pending objectively wrong review separately from lesson completion. `mobile/App.js` says completed with errors when appropriate; past results and course record remain unchanged. Details, commit list, rollback and QA: `docs/r7/LEARN_02_CHECKPOINT.md`.
- GitHub code save confirmed. NOT YET VERIFIED: test execution, CI run, Expo bundle, physical iPhone, real HTML browser, owner acceptance. VISUAL-01 and LEARN-02 still OPEN, no historic product pass deducted. Next mandatory action: run Node tests and build both platforms, inspect actual screenshots, test iPhone TTS/zoom/persistence, then advance lesson pedagogy.
 
## LEARN-02 — проверка доступности HTML переходов (2026-11-30)
- Web R7 `src/adaptive/web.js`: если обработчики LessonUI или setLib отсутствуют, кнопки не должны молчать или закрывать панель; теперь показывается понятное сообщение. Добавлены два регрессионных сценария в `tests/web-study-save.test.cjs`.
- Сохранено через GitHub: `82100ba` и `9370fb2`, дополнен `docs/r7/LEARN_02_CHECKPOINT.md` (`b77b7b8`). Ни хранилище, ни учебные материалы, ни обе версии курса не мигрировали.
- Честные статусы: SOURCE SAVED, тесты/CI/browser/iPhone/OWNER UNVERIFIED; VISUAL-01 и LEARN-02 открыты. Следующий gate — реально запустить Node tests, HTML preview, Expo iOS bundle и проверить физический iPhone (звук/оригиналы/прогресс); считать продуктовый проход закрытым только после доказательств.

## LEARN-02 validation and reliability checkpoint — 2026-11-30
- Выполнены настоящие исполняемые проверки над кодом, извлечённым из GitHub: сначала 7/7 на логику + 3/3 с имитацией DOM HTML, затем после новых исправлений 8/8. Это ограниченная V8-проверка, НЕ полная Node/CI/Expo/browser/iPhone приёмка.
- Исправлено в `mobile/learning.js`: проверка активного шага теперь зависит от длины конкретного урока, а не от жёстких 20 шагов (готовность к будущим A1–B2 урокам). В `mobile/App.js`: испанские экранные клавиши сбрасывают устаревшую оценку после правки ответа.
- Тесты обновлены: `tests/mobile-course.test.cjs`, `tests/premium-visual.test.cjs`, workflow R7 уже включает оба. Подробности и точные коммиты: `docs/r7/LEARN_02_CHECKPOINT.md`; последний checkpoint `12db55a`.
- Результат: CODE saved, targeted sandbox execution PASS; GitHub CI, node suite, Metro, actual HTML browser, real iPhone, owner acceptance still UNVERIFIED. VISUAL-01 и LEARN-02 не закрыты. Схема и пользовательский прогресс не менялись.
- Следующий gate: полный Node test workflow, отдельная HTML сборка и Expo iOS bundle, реальные скриншоты/телефон, сохранённые две резервные копии; исправлять ошибки до крупного релиза.

## НЕПРЕЛОЖНЫЙ ПРОТОКОЛ СОХРАНЕНИЯ (для каждого крупного прохода)
1. Сначала читать этот файл, `AGENTS.md`, R7 STATUS, действующую спецификацию, `git status`, ветку/HEAD; затем только файлы задачи. Не проводить бессмысленный полный повторный аудит.
2. Перед кодом сохранить задачу, её одобрение, scope, базовый SHA, критерии QA, способ rollback; не обнулять данные и не сокращать контент.
3. По завершении записать код, тесты, оригиналы (при наличии прав), checkpoint, решения и следующий шаг в **этом репозитории**, в соответствующую рабочую ветку; новый чат не заменяет Git.
4. Проверить commit SHA и **повторно прочитать** сохранённые документы/файлы через GitHub; по возможности проверить CI. `CODE / STATIC / BROWSER / DEVICE / OWNER` — разные уровни статуса.
5. Если запись/чтение или CI требуемого gate неуспешны — STOP, явно указать проблему; не заявлять «сохранено/готово». Перед завершением чата оставлять точный handoff.
6. GitHub НЕ получает сообщения чата автоматически: утверждённые изменения сначала фиксировать документально. Не изменять другие проекты этим правилом.
