'use strict';
// Runs the programs with the real compilers and interpreters.
//
//   node verify/compilers.js <group> [filter]
//
// The groups are apt, apt2, apt3, apt4, brew, brew2, brew3, brew4, macos and windows: see .github/workflows/verify.yml for the tools they need.
// The exit code is 1 if a program doesn't print the text or its tool is missing.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { exec } = require('node:child_process');
const GROUPS = require('./lib/commands.js');
const folderOf = require('./lib/folder.js');

const ROOT = path.join(__dirname, '..');
const TEXT = 'Hello, world!';
const TIME_LIMIT = 180000;
const CPU = path.join(__dirname, 'lib', 'cpu.js');

const [group, filter = ''] = process.argv.slice(2);
if (!Object.hasOwn(GROUPS, group ?? '')) {
  console.log(`usage: node verify/compilers.js ${Object.keys(GROUPS).join('|')} [filter]`);
  process.exit(2);
}

const run = (command, folder) => new Promise(resolve => {
  const child = exec(command, {
    cwd: folder, env: { ...process.env, CPU }, timeout: TIME_LIMIT, maxBuffer: 1e8, shell: group === 'windows' ? undefined : '/bin/bash',
  }, (error, stdout, stderr) => resolve({ error, stdout, stderr }));
  child.stdin.end();
});

const programs = Object.entries(GROUPS[group]).filter(([name]) => name.includes(filter)), problems = [], total = programs.length;

// Takes the next program until there are none left.
const work = async () => {
  while (programs.length) {
    const [name, command] = programs.shift();
    const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'hello-'));
    fs.copyFileSync(path.join(ROOT, folderOf('languages', name), name), path.join(folder, name));
    const { error, stdout, stderr } = await run(command.replaceAll('FILE', name), folder);
    // the text can be followed by the end of the line
    if (!error && [TEXT, TEXT + '\n', TEXT + '\r\n'].includes(stdout)) console.log('ok      ' + name);
    else {
      problems.push(name);
      const reason = error ? (error.killed ? 'too slow' : `exit code ${error.code}`) : 'wrong output';
      console.log(`PROBLEM ${name}: ${reason}\n  stdout ${JSON.stringify(stdout.slice(0, 500))}\n  stderr ${JSON.stringify(stderr.slice(-800))}`);
    }
    try { fs.rmSync(folder, { recursive: true, force: true }); } catch { /* some tools leave files that can't be deleted */ }
  }
};

Promise.all(Array.from({ length: os.availableParallelism() }, work)).then(() => {
  console.log(`${total - problems.length} right, ${problems.length} problems${problems.length ? ': ' + problems.sort().join(', ') : ''}`);
  process.exitCode = problems.length || !total ? 1 : 0;
});
