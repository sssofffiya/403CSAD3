---
name: actions-ci
description: Створити GitHub Actions CI за skill actions-ci.
---

Виклич і виконай skill `actions-ci` з `.github/skills/actions-ci/SKILL.md`. Не змінюй package-файли чи вихідний код.

**Передумови:** успішні `/repo-check`, `/scaffold` і `/jest-build`; `scripts/ci.sh`, `scripts/ci.ps1` та `.node-version` існують.

**Кроки:** прочитай наявні workflow-файли; додай або ідемпотентно онови CI за skill; перевір diff і всі критерії workflow.

**Очікувані файли:** `.github/workflows/ci.yml`.

**Команди перевірки:** перегляд `.github/workflows/ci.yml` і diff; перевірка тригерів, job, матриці, кроків, умов та артефакту за skill.

**Помилка:** на першій помилці зупинись. Виведи `actions-ci failed: <файл або перевірка> — <фактична причина>`.
