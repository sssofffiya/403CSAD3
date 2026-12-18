# Журнал роботи з AI

## Запит

Створити для репозиторію 403CSAD3 на гілці `develop` агента GitHub Copilot `js-forge`, який надалі зможе з нуля готувати проєкт JavaScript `hello` (Node.js 22 LTS, CommonJS, npm scripts, Jest), збірку, перевірки та CI. На цьому етапі створити лише маніфест агента, skills, commands і документацію — не генерувати цільовий `package.json`, код або тести.

## Створено

- Маніфест `.github/agents/js-forge.agent.md`.
- Skills `scaffold`, `jest-build`, `actions-ci`.
- Команди `repo-check`, `scaffold`, `jest-build`, `actions-ci`, `verify`, `bootstrap`.
- Документацію архітектури, використання, цей журнал і кореневий README.

## Рішення

- `bootstrap` виконує етапи послідовно та зупиняється на першій помилці.
- Перш ніж змінювати файли, `repo-check` забороняє роботу на `master`; інші гілки дозволені.
- Команди scaffold/build/CI викликають відповідні skills; `verify` залишається read-only.
- Збірка використовує тільки Node.js API; тести й CI-перевірки задаються майбутніми package scripts і локальними shell/PowerShell файлами.
- Jest фіксується точною версією; залежності встановлюються лише через `npm ci`.
- GitHub Actions використовує одну матрицю на три ОС і повторно використовує локальні CI-скрипти.
- У репозиторій цього завдання не додаються код цільового проєкту, package-файли чи тести.
