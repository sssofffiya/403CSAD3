---
name: verify
description: Перевірити результат bootstrap без змін у файлах.
---

Виконай лише read-only перевірки. Не редагуй і не видаляй файли, не запускай команди, що змінюють конфігурацію або встановлюють залежності. Використай окремі прості команди без конвеєрів.

**Передумови:** очікується вже створений цільовий проєкт; `node_modules/` має бути доступним для запуску тестів. Якщо відсутній, зафіксуй це як невдалу перевірку, не встановлюй пакети.

**Кроки й очікувані файли:** перевір наявність структури `lib/`, `bin/`, `test/`, `scripts/`, `docs/`; `lib/math.js`, `lib/hello.js`, `bin/hello.js`, `test/math.test.js`, `test/hello.test.js`, `scripts/bundle.js`, `scripts/ci.sh`, `scripts/ci.ps1`, `package.json`, `package-lock.json`, `jest.config.js`, `.node-version`, `README.md`, `CHANGELOG.md`, `.gitignore`, `.gitattributes`, `.github/workflows/ci.yml`.

**Перевірки (кожну команду запускай окремо):**

1. Переглянь файли та переконайся, що `package.json` має scripts `build: node scripts/bundle.js`, `test: jest --coverage`, `start: node build/hello.js` і `ci`; Jest зафіксований точною версією у `devDependencies`, а `.node-version` містить major `22`. Перевір `jest.config.js`: `testMatch` відповідає `test/**/*.test.js`, coverage охоплює `lib/**`, а пороги `statements` і `lines` дорівнюють 100%. Переконайся, що `.gitignore` містить `node_modules/`, `build/`, `coverage/`, `*.log`, `.env`, `.DS_Store`, `.idea/` і `.vscode/`.
2. Виконай `npm test`; звір, що `BasicAddition` та тести `helloText()` пройшли, а statements і lines дорівнюють 100%.
3. Виконай `node build/hello.js`; очікуваний вивід — рівно `Hello World`.
4. Переглянь `.github/workflows/ci.yml`: `strategy.matrix.os` має рівно `ubuntu-latest`, `windows-latest`, `macos-latest`; workflow має `push` і `pull_request` для `develop` та `master`.
5. Переглянь `git ls-files -- build coverage node_modules`; жоден файл із цих каталогів не має бути відстежуваним.
6. Переглянь список відстежуваних файлів і вміст конфігурації на предмет секретів. Не виводь значення секретів; якщо виявлено потенційний секрет, вкажи лише файл і тип проблеми.

**Повідомлення про помилку:** для кожного провалу назви перевірку, команду та фактичну причину. Заверши статусом `verify: PASS` лише коли всі перевірки успішні; інакше `verify: FAIL`. Не виправляй помилки в цій команді.
