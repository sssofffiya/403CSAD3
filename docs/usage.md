# Використання js-forge

## Запуск у Copilot

Відкрий цей репозиторій у середовищі GitHub Copilot, яке підтримує кастомні агенти та prompt-команди. Обери агента `js-forge` або виконай `/bootstrap`. Команда послідовно перевірить Git-репозиторій, створить структуру, тести, збірку й CI та виконає read-only фінальну перевірку.

Поточна гілка `master` заборонена: `repo-check` зупиниться до змін. Кожен етап можна запускати окремо: `/repo-check`, `/scaffold`, `/jest-build`, `/actions-ci`, `/verify`. Після помилки спершу розбери вказану причину; не запускай наступний етап, доки попередній не завершився успішно.

Цей репозиторій містить лише опис агента й не має `package.json` або цільового коду до виконання `/bootstrap`.

## Перевірка у Windows PowerShell

Після успішного bootstrap відкрий PowerShell у корені проєкту та виконуй команди окремо:

```powershell
node --version
npm ci
npm test
npm run build
node build/hello.js
npm run ci
```

Очікувана версія Node — 22.x; `node build/hello.js` має вивести `Hello World`. Для CI-скрипта використовуй `pwsh -File scripts/ci.ps1`; для `npm run ci` package script має викликати PowerShell варіант у Windows. У разі ненульового exit code зупинись і виправ причину перед наступною командою.

## Перевірка у Git Bash

У Git Bash у корені проєкту виконуй команди окремо:

```bash
node --version
npm ci
npm test
npm run build
node build/hello.js
npm run ci
```

Щоб запустити CI-скрипт прямо, використовуй `bash scripts/ci.sh`. Очікуваний вивід bundle — `Hello World`. Збірка генерує `build/hello.js`; каталоги `build/`, `coverage/` і `node_modules/` ігноруються Git.

## Очікуваний CI

Workflow `.github/workflows/ci.yml` запускається на `push` і `pull_request` у `develop` та `master`. Матриця перевіряє `ubuntu-latest`, `windows-latest` і `macos-latest`, використовуючи `.node-version`; після успішної перевірки завантажується артефакт `hello-<os>`.
