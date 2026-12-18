---
name: jest-build
description: Додати Jest, bundle і локальні CI-скрипти за відповідним skill.
---

Виклич і виконай skill `jest-build` з `.github/skills/jest-build/SKILL.md`. Не переходь до наступного skill.

**Передумови:** успішні `/repo-check` і `/scaffold`; Node.js 22 доступний. Ознайомся з наявними package-файлами перед змінами.

**Кроки:** додай або узгодь package metadata та lockfile з точною версією Jest; встановлюй пакети лише через `npm ci`; створи Jest-конфігурацію, тести, bundler і два CI-скрипти; запусти перевірки skill окремими командами.

**Очікувані файли:** `package.json`, `package-lock.json`, `jest.config.js`, `test/math.test.js`, `test/hello.test.js`, `scripts/bundle.js`, `scripts/ci.sh`, `scripts/ci.ps1`.

**Команди перевірки:** `npm ci`, `npm test`, `npm run build`, `node build/hello.js`, `npm run ci` — кожна окремо.

**Помилка:** на першій помилці зупинись; не обходь відхилення команди середовищем. Виведи `jest-build failed: <етап або команда> — <фактична причина>`.
