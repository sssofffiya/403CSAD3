# Skill: actions-ci

Створи GitHub Actions workflow, що перевіряє однакові локальні CI-скрипти на Linux, Windows і macOS.

## Передумови

- Етапи `scaffold` і `jest-build` успішні; `.node-version` містить `22`, а `scripts/ci.sh` і `scripts/ci.ps1` уже перевірені.
- Переглянь існуючий `.github/workflows/ci.yml` і не додавай дубльовані workflows, triggers, jobs чи кроки.

## Файл

Створи або акуратно онови `.github/workflows/ci.yml`:

- Події `push` і `pull_request`, тільки для гілок `develop` і `master`.
- Один job `build` із `strategy.fail-fast: false` та `strategy.matrix.os` рівно `[ubuntu-latest, windows-latest, macos-latest]`.
- У кроках мають бути checkout, `actions/setup-node` із `node-version-file: .node-version` та npm cache.
- На Linux і macOS запускай `bash scripts/ci.sh`; на Windows — `pwsh -File scripts/ci.ps1`. Використай явні умови за ОС.
- Після успішного CI завантаж `build/hello.js` як артефакт `hello-${{ matrix.os }}` (наприклад, `actions/upload-artifact`).
- Не повторюй команди збирання або тестування в YAML: джерелом правди є локальні CI-скрипти.

## Перевірка

1. Перевір YAML і diff, переконайся, що тригер охоплює лише `develop` і `master`.
2. Перевір, що матриця має рівно три потрібні ОС, присутній `fail-fast: false`, а умови кроків відповідають платформам.
3. Переконайся, що назва артефакту має формат `hello-<os>`, а `build/hello.js` створюється CI-скриптом до завантаження.
4. Не вдавай локальне виконання GitHub Actions. У разі помилки конфігурації зупинись і повідом конкретний файл/крок.

## Приклад

**Вхід:** `/actions-ci` після успішного `jest-build`.

**Очікуваний результат:** один workflow `ci.yml` із двома подіями, трьома платформами й артефактом для кожної ОС.

**Перевірки:** структурний перегляд YAML та diff; перевірки вимог із попереднього списку.

**Типова помилка:** workflow не знаходить `build/hello.js`. **Порада:** переконайся, що платформний крок запускає повний `scripts/ci.*`, а завантаження артефакту стоїть після успішного кроку CI.
