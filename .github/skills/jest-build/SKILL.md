# Skill: jest-build

Додай тестування, coverage, збірку й локальні CI-скрипти для `hello`. Використовуй CommonJS, Node.js 22 та npm scripts.

## Передумови

- `scaffold` завершився успішно; `node bin/hello.js` виводить `Hello World`.
- Перевір файли окремими простими командами, по одній команді за раз:

  ```powershell
  Test-Path package.json
  Test-Path package-lock.json
  Test-Path jest.config.js
  Test-Path scripts/bundle.js
  Test-Path scripts/ci.sh
  Test-Path scripts/ci.ps1
  ```

- Для кожного цільового файла спочатку перевір наявність окремою командою `Test-Path <шлях>`. Якщо файла немає, не запускай для нього `Get-Content` — створи його інструментом запису файлів. Якщо файл уже є, прочитай його окремою командою `Get-Content <шлях>`, збережи придатний вміст і інтегруй лише відсутні вимоги без дублікатів.
- Створюй і редагуй файли інструментом запису файлів, а не shell-командами.
- Не встановлюй залежності через `npm install`. У `package.json` вкажи Jest у `devDependencies` з точною версією без `^`/`~`; після створення чи узгодження обох package-файлів встановлюй залежності тільки командою `npm ci`. Якщо lockfile відсутній, сформуй його без встановлення пакетів і лише після цього виконай `npm ci`.

## Файли та поведінка

- `package.json` і `package-lock.json`: CommonJS-пакет, приватний проєкт, версія Node 22; scripts: `"build": "node scripts/bundle.js"`, `"test": "jest --coverage"`, `"start": "node build/hello.js"`. `"ci"` має бути кросплатформним Node.js inline-dispatcher: на `process.platform === 'win32'` спершу запускає `pwsh -File scripts/ci.ps1`; лише якщо запуск завершується з `ENOENT`, повторює запуск через `powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/ci.ps1`. Інші помилки чи ненульовий код `pwsh` не маскуються fallback-ом. На інших ОС запускає `bash scripts/ci.sh`. Передавай стандартні потоки дочірнього процесу й повертай його ненульовий код завершення. Це не дублює CI-логіку.
- `jest.config.js`: `testMatch` для `test/**/*.test.js`; coverage збирається з `lib/**`; `coverageThreshold.global` вимагає 100% для `statements` і `lines`.
- `test/math.test.js`: тест `BasicAddition`, що перевіряє `add(2, 3) === 5`.
- `test/hello.test.js`: перевіряє результат `helloText()`.
- `scripts/bundle.js`: тільки вбудовані можливості Node.js; створює `build/hello.js` як один файл із першого рядка `#!/usr/bin/env node`, який виводить `Hello World`. Не додавай сторонній bundler.
- `scripts/ci.sh` і `scripts/ci.ps1`: однакові кроки й порядок — `npm ci`, `npm test`, `npm run build`, запуск `node build/hello.js`, порівняння виводу з `Hello World`. Будь-яка помилка або невідповідний вивід має дати ненульовий exit code. Bash-скрипт має завершуватись при помилці; PowerShell має явно перевіряти `$LASTEXITCODE` для зовнішніх команд і бути сумісним із Windows PowerShell 5.1 (без синтаксису чи командлетів, доступних лише у PowerShell 7+).
- `npm run ci` має вибрати `bash scripts/ci.sh` на Unix-подібних системах. У Windows спочатку запускай `pwsh -File scripts/ci.ps1`, а якщо `pwsh` відсутній (`ENOENT`) — `powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/ci.ps1`; fallback не повинен приховувати інші помилки.
- Не додавай `node_modules/`, `build/` чи `coverage/` до репозиторію.

## Перевірка

Запускай команди окремо й перевіряй кожен exit code:

1. `npm ci`.
2. `npm test` — тести проходять, statements і lines мають 100%.
3. `npm run build`.
4. `node build/hello.js` — вивід рівно `Hello World`.
5. `npm run ci` — усі кроки успішні, у Windows перевіряючи fallback на Windows PowerShell 5.1, якщо `pwsh` відсутній.

Якщо команда відхилена середовищем, не шукай обхідного способу: зупинись і повідом, що треба виконати вручну. Читання файлів виконуй окремими командами `Get-Content <шлях>`, створення й редагування — інструментом запису файлів.

## Приклад

**Вхід:** `/jest-build` після успішного `scaffold`.

**Очікуваний результат:** pinned Jest і узгоджений lockfile; Jest-конфігурація, два тести, bundle-скрипт і обидва локальні CI-скрипти; `npm test`, `npm run build` та `node build/hello.js` проходять.

**Перевірки:** команди з попереднього списку в заданій послідовності.

**Типова помилка:** поріг coverage не пройдено, хоча тести зелені. **Порада:** перевір `collectCoverageFrom` для всіх `lib/**` і додай тест для кожної непокритої функції; не знижуй 100% поріг.
