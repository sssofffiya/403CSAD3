# Skill: scaffold

Підготуй базову структуру цільового проєкту `hello`, не створюючи поки package-конфігурацію, Jest-тести чи скрипти збирання — це окремий етап `jest-build`.

## Передумови

- `/repo-check` завершився успішно; поточна гілка не `master`.
- Переглянуто Git status і всі файли/каталоги, які планується змінити.
- Якщо файл уже є, збережи його придатний вміст і додай лише відсутні вимоги.
- Перевір наявність каталогів і файлів окремими простими командами, по одній команді за раз:

  ```powershell
  Test-Path lib
  Test-Path bin
  Test-Path test
  Test-Path scripts
  Test-Path docs
  Test-Path lib/math.js
  Test-Path lib/hello.js
  Test-Path bin/hello.js
  Test-Path .node-version
  Test-Path README.md
  Test-Path CHANGELOG.md
  Test-Path .gitattributes
  Test-Path .gitignore
  ```

- Для читання наявного файла використовуй окрему команду `Get-Content <шлях>`. Створюй і редагуй файли інструментом запису файлів, а не shell-командами.

## Очікувана структура

Створи каталоги `lib/`, `bin/`, `test/`, `scripts/`, `docs/` та файли:

- `lib/math.js`: CommonJS-модуль із функцією `add(a, b)`.
- `lib/hello.js`: CommonJS-модуль із функцією `helloText()`, що повертає рядок `Hello World`.
- `bin/hello.js`: викликає `helloText()` та виводить результат у консоль.
- `.node-version`: лише мажорна версія Node — `22`.
- `README.md`: український опис; дані студентки, група КІ-403 і варіант 3.
- `CHANGELOG.md`: початковий запис про створення проєкту.
- `.gitattributes` з правилами `* text=auto`, `*.sh eol=lf`, `*.ps1 eol=crlf`.
- `.gitignore` з окремими записами `node_modules/`, `build/`, `coverage/`, `*.log`, `.env`, `.DS_Store`, `.idea/`, `.vscode/`.

Експортуй модулі через `module.exports`; не додавай зайвих залежностей. Не створюй тут `package.json`, lockfile, тести, bundle чи workflow.

## Перевірка

1. Перевір наявність кожного потрібного шляху окремою командою `Test-Path <шлях>`; для читання файлів використовуй окремі команди `Get-Content <шлях>`. Переглянь diff і переконайся, що дублікати в `.gitignore` не з'явилися.
2. Виконай окремою командою `node bin/hello.js`; очікуваний вивід — рівно `Hello World`.
3. Перевір код завершення команди. Якщо Node.js відсутній або перевірка не пройшла, зупинись і повідом причину; не переходь до наступного етапу автоматично.

## Приклад

**Вхід:** `/scaffold` у перевіреному репозиторії без наявної структури `hello`.

**Очікуваний результат:** п'ять каталогів і перелічені файли створені; `node bin/hello.js` друкує `Hello World`.

**Перевірки:** перегляд структури й diff; окремий запуск `node bin/hello.js`.

**Типова помилка:** `Cannot find module '../lib/hello'`. **Порада:** звір шлях у `bin/hello.js` та експорт `helloText` у `lib/hello.js`; залиш CommonJS-шлях відносно файлу.
