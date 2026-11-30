> **LIVE-STATE WARNING / 2026-11-30:** This report was written for R7 on 2026-11-23 and is **historical**. The canonical, continuously maintained current state is **[docs/CURRENT_POINTER.json](CURRENT_POINTER.json)**, with project [START_HERE](../START_HERE.md), [CHRONOLOGY](CHRONOLOGY.md), [FEATURE_MATRIX](FEATURE_MATRIX.md). Latest code candidate before document-only governance updates: `ba5312e` (untested on Mac/iPhone); last owner-tested code `293c65f6` (4 iPhone PASS/2 FAIL); the 25 source images are now included in native library, eight scheme digital views and partial settings in later untested candidate. Do not treat 2026-11-23 counts as the latest feature state. Historical pass 11 OPEN and five nominal remaining by 2026-11-03 handover, but verified remaining UNKNOWN.

# Подтверждённый статус Mi Español — R7

Проверено по GitHub 2026-11-23. Этот файл — индекс; подробности и доказательства: [PROJECT_CONTINUITY.md](../PROJECT_CONTINUITY.md), [R7 STATUS](r7/STATUS.md), [Dual-platform checkpoint](r7/DUAL_PLATFORM_CHECKPOINT.md), [Audio/Navigation](r7/AUDIO_AND_NAVIGATION.md). Исторические R6-аудиты сохранены без изменения.

## Рабочая линия
- Репозиторий: VvikB/Mi-Espa-ol; ветка `r7-adaptive-learning`.
- Проверенное сравнение с `929f7cbed7888e8d7b58f1d0e38d9a1f884a9c34`: +1 документальный коммит, добавивший `PROJECT_CONTINUITY.md`; продуктовый код с этой базовой точки не менялся.
- R6 historical review: `r6-a1-lessons`, `3cf51d31fe542e868fb55b8ab0ba5a29eacf2940`; R7 его не заменяет.
- Две обязательные платформы одного продукта: HTML/Web и React Native/Expo, с общим адаптивным JS-ядром. Не объявлять отдельный Web preview полноценной приёмкой HTML.

## Что подтверждается сохранёнными кодом и отчётами R7
- Expo: 6 уроков A1 / 120 заданий / 483 словарные записи / 73 цифровые таблицы / 16 оригинальных грамматических WebP, подключённых через `mobile/originals.js`. Наличие ассетов не означает приёмку жестов zoom на iPhone.
- Пять намеренно текстовых вкладок: Сегодня, Уроки, Слова, Грамматика, Прогресс.
- Адаптивный план, реальные журналы занятия, календарь на 28 дней, шестинавыковая статистика; повторение ошибок не меняет оценки полного урока.
- В Expo реализован экспорт JSON с SHA-256; безопасный импорт/merge с откатом пока не реализован и не принят. Web и Expo хранят отдельные данные, автоматической синхронизации нет.
- Пользователь ранее подтверждал запуск обоих вариантов. Expo-звук ранее не работал; изменения TTS находятся в коде, но аудиоприёмка исправления не подтверждена.

## Не подтверждено
- Полный GitHub Actions PASS в этой точке, актуальная Expo iOS bundle/runtime проверка, окончательная браузерная регрессия HTML.
- Отображение и pinch-zoom GRAMMAR-01/06/16 на физическом iPhone, offline-проверка, реальная работа TTS.
- Подтверждённый импорт личной истории без потери данных; cross-device sync; полный курс A1–B2; независимая ELE-приёмка.
- Исторически оставшееся число из утверждённых 15 продуктовых проходов: **UNKNOWN до сверки первичного плана**. Количество R7-коммитов не равно завершённым продуктовым проходам.

## Ограничения и защита
- Не сбрасывать Expo Go/SQLite, не удалять R6 StateStore, не перезаписывать личный прогресс и не публиковать пользовательские backups в публичном репозитории.
- Не заменять оригиналы демонстрационными материалами и не менять канонические данные в обход источников.
- Следующие проверяемые шаги изложены в [NEXT_ACTIONS.md](NEXT_ACTIONS.md).
