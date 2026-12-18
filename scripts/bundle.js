'use strict';

const fs = require('node:fs');
const path = require('node:path');

const helloModulePath = path.join(__dirname, '..', 'lib', 'hello.js');
const buildDirectory = path.join(__dirname, '..', 'build');
const bundlePath = path.join(buildDirectory, 'hello.js');
const helloModule = fs.readFileSync(helloModulePath, 'utf8').trimEnd();
const bundle = `#!/usr/bin/env node\n${helloModule}\n\nconsole.log(helloText());\n`;

fs.mkdirSync(buildDirectory, { recursive: true });
fs.writeFileSync(bundlePath, bundle, { mode: 0o755 });
