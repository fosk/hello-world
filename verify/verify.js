'use strict';
// Checks the programs of this repository.
//
//   node verify/verify.js            checks everything and prints a summary
//   node verify/verify.js befunge    checks only the files whose path contains "befunge" and lists them
//
// The exit code is 1 if there are problems.
const fs = require('node:fs');
const path = require('node:path');
const { runInThisContext } = require('node:vm');
const { TEXTS, LENGTHS } = require('./lib/texts.js');
const folderOf = require('./lib/folder.js');

// Adds the folder to the names of the programs in languages/.
const withFolder = table => Object.fromEntries(Object.entries(table).map(([name, value]) => [folderOf('languages', name) + name, value]));
const commands = withFolder(Object.assign({}, ...Object.values(require('./lib/commands.js'))));

const ROOT = path.join(__dirname, '..');
const TEXT = 'Hello, world!';
const TIME_LIMIT = 10000;

// Python programs written only with symbols: neither an interpreter nor a way to read the text.
const SKIPPED = ['hello-pychr.pychr', 'hello-pyfuck.pyfuck'];

// The text can be followed by the end of the line.
const isRight = output => [TEXT, TEXT + '\n', TEXT + '\r\n'].includes(output);

// Stops the interpreters that never end, as it can happen with a wrong program.
const runWithLimit = (run, source) => {
  globalThis.task = () => run(source);
  return runInThisContext('task()', { timeout: TIME_LIMIT });
};

const folders = ['languages', 'esolang'].flatMap(parent => fs.readdirSync(path.join(ROOT, parent)).map(folder => `${parent}/${folder}/`));
const files = folders.flatMap(folder =>
  fs.readdirSync(path.join(ROOT, folder)).filter(name => name.startsWith('hello-')).map(name => folder + name));

// The interpreters are in languages.js, for the whole languages/ folder, and in one file for each folder of esolang/.
const interpreters = withFolder(require('./interpreters/languages.js'));
for (const folder of folders.filter(folder => folder.startsWith('esolang/'))) {
  for (const [name, run] of Object.entries(require(`./interpreters/${path.basename(folder)}.js`))) interpreters[folder + name] = run;
}

// Returns how the program was checked, or stops at the first problem.
const check = file => {
  const name = path.basename(file), content = fs.readFileSync(path.join(ROOT, file)), run = interpreters[file];
  if (/\.(png|brotlipython|bytesyze)$/.test(name)) {
    if (!isRight(runWithLimit(run, content))) throw Error('wrong output');
    return 'run';
  }
  const source = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(content);
  if (source.includes('\r') && !/\.(bat|cmd)$/.test(name)) throw Error('unexpected carriage return');
  if (run) {
    // some programs have more than one starting point, and each of them must print the text
    const outputs = [runWithLimit(run, source)].flat();
    if (!outputs.length || !outputs.every(isRight)) throw Error('wrong output: ' + JSON.stringify(outputs).slice(0, 80));
    return 'run';
  }
  if (SKIPPED.includes(name)) return 'skipped';
  if (name in LENGTHS) {
    const [pattern, expected] = LENGTHS[name], length = source.match(pattern)?.[1];
    if (+length !== expected) throw Error(`the length is ${length} instead of ${expected}`);
  }
  if (name in TEXTS ? !isRight(TEXTS[name](source)) : !source.includes(TEXT)) throw Error('the text is missing');
  return 'read';
};

// The tables must list each file once and mark as verified the programs that have an interpreter or a command for the real tool.
// The README must link each page of tables/.
const checkTables = () => {
  const problems = [], listed = new Set(), readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  for (const name of fs.readdirSync(path.join(ROOT, 'tables'))) {
    const page = 'tables/' + name;
    if (!readme.includes(`](${page})`)) problems.push(`README.md: no link to ${page}`);
    for (const line of fs.readFileSync(path.join(ROOT, page), 'utf8').split('\n')) {
      const [, name, link, verified] = line.match(/^\| .* \| \[(hello-[^\]]+)\]\(\.\.\/([^)]+)\) \| (Yes|No) \|/) ?? [];
      if (!name) continue;
      const file = decodeURIComponent(link);
      if (path.basename(file) !== name || !files.includes(file)) problems.push(`${page}: wrong link to ${file}`);
      if (listed.has(file)) problems.push(`${page}: ${file} is listed twice`);
      if ((interpreters[file] || commands[file]) && verified === 'No') problems.push(`${page}: ${file} is not marked as verified`);
      listed.add(file);
    }
  }
  for (const file of files) if (!listed.has(file)) problems.push(`tables: ${file} is missing`);
  return problems;
};

const filter = process.argv[2], count = { run: 0, read: 0, skipped: 0 }, problems = [];
for (const file of files.filter(file => !filter || file.includes(filter))) {
  try {
    const result = check(file);
    count[result]++;
    if (filter) console.log(result.padEnd(8) + file);
  } catch (error) {
    problems.push(`${file}: ${error.message}`);
  }
}
if (!filter) {
  problems.push(...checkTables());
  for (const file in { ...interpreters, ...commands }) if (!files.includes(file)) problems.push(`${file}: the program is missing`);
}
for (const problem of problems) console.log('PROBLEM ' + problem);
console.log(`${count.run} run, ${count.read} read, ${count.skipped} skipped, ${problems.length} problems`);
process.exitCode = problems.length ? 1 : 0;
