---
name: scaffold
description: Створити базову структуру проєкту hello за skill scaffold.
---

Виклич і виконай skill `scaffold` з `.github/skills/scaffold/SKILL.md`. Не переходь до інших skills.

**Передумови:** успішний `/repo-check`; робоча гілка не `master`.

**Кроки:** перевір наявні цільові файли та Git status; виконай правила skill; запусти його перевірку окремою командою.

**Очікувані файли:** каталоги `lib/`, `bin/`, `test/`, `scripts/`, `docs/`; `lib/math.js`, `lib/hello.js`, `bin/hello.js`, `.node-version`, `README.md`, `CHANGELOG.md`, `.gitattributes`, `.gitignore`.

**Команди перевірки:** `node bin/hello.js`; перегляд diff і структури.

**Помилка:** на першій помилці зупинись і не запускай наступний етап. Виведи `scaffold failed: <етап або команда> — <фактична причина>`.
