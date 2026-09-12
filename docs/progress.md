# Журнал этапов разработки — Task Tracker

## ЛР 1 — Старт проекта на React и TypeScript
- Создан единый репозиторий с пакетом `frontend`, стартовый экран, строгая конфигурация TypeScript и воспроизводимая сборка.

## ЛР 2 — Страницы приложения и навигация

### Результат
- Установлен `react-router`, в `main.tsx` подключён единственный `BrowserRouter`.
- Описаны типы `Task`, `TaskStatus`, `TaskPriority` (`src/types/task.ts`) и 6 демонстрационных записей (`src/data/tasks.ts`).
- Созданы общий `AppLayout` с `NavLink` и `Outlet`, компонент `TaskCard` и страницы `TasksPage`, `TaskDetailsPage`, `NewTaskPage`, `NotFoundPage`.

### Шаги проверки
1. Открытие `/` перенаправляет на `/tasks` и показывает 6 карточек задач.
2. Открытие `/tasks/t1` и `/tasks/t2` показывает разные подробности; прямое открытие и F5 работают.
3. Переход на `/tasks/new` открывает заглушку с общей шапкой; переходы в Network не перезагружают HTML-документ.
4. Открытие `/unknown` показывает «Страница не найдена», а `/tasks/missing` — «Задача не найдена».
5. Проверены узкий экран 360px, навигация Tab/Enter и сборка `npm run build && npm run preview`.
