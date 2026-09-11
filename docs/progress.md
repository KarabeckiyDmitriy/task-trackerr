# Журнал этапов разработки — Task Tracker

## ЛР 1 — Старт проекта на React и TypeScript

### Результат
- Выбрана тема 1 (**Task Tracker** — личный список задач со сроками и приоритетами).
- Создан единый репозиторий с пакетом `frontend` (React + TypeScript + Vite).
- Удалены стартовые шаблонные логотипы и счётчик, настроены `index.html` (`lang="ru"`), `App.tsx`, `App.css`, `index.css`.
- Зафиксированы `.gitignore`, `.node-version`, `README.md` и `docs/progress.md`.

### Шаги проверки
1. `cd frontend && npm ci && npm run dev` — открывается экран Task Tracker без ошибок в консоли.
2. Проверка `strict: true` — временное присвоение числа `appTitle` вызывает ошибку `npm run build`; после возврата строки сборка проходит.
3. `npm run build && npm run preview` — production-сборка открывается корректно, горизонтальной прокрутки на 360px нет.
4. Чистая копия репозитория устанавливается через `npm ci` и собирается через `npm run build`.
