'use strict';
// Building blocks shared by the interpreters in this folder.
const { runInNewContext } = require('node:vm');

// Programs that run for longer than this are considered endless.
const STEP_LIMIT = 2e6;

// ---- Reading a program ----

// Matches the whole text or stops: the interpreters refuse what they do not know.
const mustMatch = (text, pattern) => {
  const m = text.match(pattern);
  if (!m) throw Error('unexpected syntax: ' + text.slice(0, 40));
  return m;
};

// Programs with one instruction, or a few, that print the text in the first group of `pattern`.
const captured = pattern => source => mustMatch(source, pattern)[1];

// Reads the program as a sequence of instructions, all matching `pattern`,
// and joins what `print` returns for each of them.
const sequence = (pattern, print) => source => {
  const text = source.replace(/\s+$/, ''), next = new RegExp(pattern.source, 'yu');
  let out = '';
  for (let i = 0; i < text.length; i = next.lastIndex) {
    next.lastIndex = i;
    const m = next.exec(text);
    if (!m || !m[0]) throw Error('unexpected syntax at ' + i + ': ' + text.slice(i, i + 12));
    out += print(m);
  }
  return out;
};

// Sequences whose instructions print a character: literally, or from its code.
const literals = pattern => sequence(pattern, m => m[1]);
const decimals = pattern => sequence(pattern, m => String.fromCharCode(+m[1]));
const hexadecimals = pattern => sequence(pattern, m => String.fromCharCode(parseInt(m[1], 16)));
const binaries = pattern => sequence(pattern, m => String.fromCharCode(parseInt(m[1], 2)));

// Programs that push a text and print it from the top of the stack. The first group of `pattern`
// is the text; the second one, if any, holds the commands that print it, one for each character.
const reversedString = pattern => source => {
  const [, text, prints] = mustMatch(source, pattern);
  if (prints !== undefined && prints.length !== text.length) throw Error('unexpected number of prints');
  return [...text].reverse().join('');
};

// Sequences whose instructions give a code and, by their length, how many times to print it.
const repeated = (pattern, toCode = Number) => sequence(pattern, m => String.fromCharCode(toCode(m[1])).repeat(m[2].length));

// Like `sequence`, but skips what does not match.
const collect = (pattern, print) => source => [...source.matchAll(pattern)].map(m => print(m)).join('');

// Comma-separated character codes.
const codeList = list => list.split(',').map(x => String.fromCharCode(+mustMatch(x, /^\s*(\d+)\s*$/)[1])).join('');

// Characters of `size` bits each, most significant bit first unless `lowFirst`.
const fromBits = (bits, size, lowFirst = false) => {
  if (bits.length % size && !lowFirst) throw Error('incomplete character: ' + bits.length + ' bits');
  let out = '';
  for (let i = 0; i < bits.length; i += size) {
    const group = [...bits.slice(i, i + size).padEnd(size, '0')];
    out += String.fromCharCode(parseInt((lowFirst ? group.reverse() : group).join(''), 2));
  }
  return out;
};

// Pops the top of the stack, or stops if it is empty.
const popFrom = stack => () => {
  if (!stack.length) throw Error('empty stack');
  return stack.pop();
};

// Languages where a single command prints the whole text.
const builtIn = command => source => {
  if (source.trim() !== command) throw Error('unexpected program');
  return 'Hello, world!';
};

const ELEMENTS = ('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr ' +
  'Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu ' +
  'Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr ' +
  'Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og').split(' ');

const atomicNumber = symbol => {
  if (!ELEMENTS.includes(symbol)) throw Error('unknown element ' + symbol);
  return ELEMENTS.indexOf(symbol) + 1;
};

// ---- Brainfuck and its relatives ----

const matchBrackets = (program, open = '[', close = ']') => {
  const jumps = {}, waiting = [];
  program.forEach((x, i) => {
    if (x === open) waiting.push(i);
    if (x === close) {
      const start = waiting.pop();
      if (start === undefined) throw Error('unmatched ' + close);
      jumps[start] = i;
      jumps[i] = start;
    }
  });
  if (waiting.length) throw Error('unmatched ' + open);
  return jumps;
};

// 8-bit cells, tape without ends, empty input. Any other character is a comment, or is printed if `print` is set.
const brainfuck = (source, { print = false } = {}) => {
  const program = [...source], jumps = matchBrackets(program), cells = {};
  let pointer = 0, steps = 0, out = '';
  for (let i = 0; i < program.length; i++) {
    if (++steps > STEP_LIMIT) throw Error('step limit');
    const x = program[i], cell = cells[pointer] || 0;
    if (x === '+') cells[pointer] = (cell + 1) % 256;
    else if (x === '-') cells[pointer] = (cell + 255) % 256;
    else if (x === '>') pointer++;
    else if (x === '<') pointer--;
    else if (x === '.') out += String.fromCharCode(cell);
    else if (x === ',') cells[pointer] = 0;
    else if (x === '[') i = cell ? i : jumps[i];
    else if (x === ']') i = cell ? jumps[i] : i;
    else if (print) out += x;
  }
  return out;
};

// Dialects that only rename the commands. `table` gives the Brainfuck command of each token;
// a token is a character, a word, a line or a fixed number of characters.
const dialect = (table, unit = 'character') => source => {
  let tokens = [...source.replace(/\s+/g, '')];
  if (unit === 'word') tokens = source.trim().split(/\s+/);
  else if (unit === 'line') tokens = source.trim().split('\n').map(line => line.trim());
  else if (unit !== 'character') tokens = tokens.join('').match(new RegExp(`.{1,${unit}}`, 'gu'));
  return brainfuck(tokens.map(token => {
    if (!(token in table)) throw Error('unknown token ' + token);
    return table[token];
  }).join(''));
};

// Like `dialect`, for commands made of any number of characters or words: they are found by comparing the longest ones first.
// Spaces and line breaks between them are ignored.
const phrases = (table, { ignoreCase = false } = {}) => source => {
  const lower = text => ignoreCase ? text.toLowerCase() : text, text = lower(source.replace(/\s+/g, ' ').trim());
  const names = Object.keys(table).map(lower).sort((a, b) => b.length - a.length);
  const commands = Object.fromEntries(Object.entries(table).map(([name, command]) => [lower(name), command]));
  let program = '';
  for (let i = 0; i < text.length;) {
    if (text[i] === ' ') i++;
    else {
      const name = names.find(name => text.startsWith(name, i));
      if (!name) throw Error('unknown command at ' + text.slice(i, i + 12));
      program += commands[name];
      i += name.length;
    }
  }
  return brainfuck(program);
};

// Languages with a single accumulator, such as Deadfish: `table` names the commands.
const accumulator = ({ increment, decrement, square, print, zero, skip = '' }, wrap = false) => source => {
  let value = 0, out = '';
  for (const x of source) {
    if (x === increment) value++;
    else if (x === decrement) value--;
    else if (x === square) value *= value;
    else if (x === zero) value = 0;
    else if (x === print) out += String.fromCharCode(value);
    else if (/\S/.test(x) && !skip.includes(x)) throw Error('unknown command ' + x);
    if (wrap && (value === -1 || value === 256)) value = 0;
  }
  return out;
};

// Languages that write the codes on a tape with two commands and print it when they end.
const tapeText = (increment, next) => source => {
  const cells = [0];
  for (const x of source) {
    if (x === increment) cells.push(cells.pop() + 1);
    else if (x === next) cells.push(0);
    else if (/\S/.test(x)) throw Error('unknown command ' + x);
  }
  if (!cells.at(-1)) cells.pop();
  return String.fromCharCode(...cells);
};

// ---- Other machines used by more than one language ----

// Befunge: the pointer moves on a grid whose opposite edges are joined.
const befunge = (source, { funge98 = false } = {}) => {
  const rows = source.replace(/\n$/, '').split('\n'), stack = [];
  const width = funge98 ? Math.max(...rows.map(row => row.length)) : 80, height = funge98 ? rows.length : 25;
  if (rows.length > height || rows.some(row => row.length > width)) throw Error('the program is too large');
  const directions = { '<': [-1, 0], '>': [1, 0], '^': [0, -1], v: [0, 1] };
  let x = 0, y = 0, dx = 1, dy = 0, quoted = false, out = '';
  const pop = () => stack.pop() ?? 0;
  const move = () => {
    x = (x + dx + width) % width;
    y = (y + dy + height) % height;
  };
  for (let steps = 0; steps < STEP_LIMIT; steps++) {
    const command = rows[y]?.[x] ?? ' ';
    if (command === '"') quoted = !quoted;
    else if (quoted) stack.push(command.charCodeAt(0));
    else if (command in directions) [dx, dy] = directions[command];
    else if (/\d/.test(command)) stack.push(+command);
    else if (command === '+') stack.push(pop() + pop());
    else if (command === '*') stack.push(pop() * pop());
    else if (command === '-') stack.push(-pop() + pop());
    else if (command === ':') stack.push(...Array(2).fill(pop()));
    else if (command === '$') pop();
    else if (command === ',') out += String.fromCharCode(pop());
    else if (command === '#') move();
    else if (command === '_') [dx, dy] = pop() ? [-1, 0] : [1, 0];
    else if (command === '|') [dx, dy] = pop() ? [0, -1] : [0, 1];
    else if (command === '@') return out;
    else if (command !== ' ' && !(funge98 && command === 'z')) throw Error('unknown command ' + command);
    move();
  }
  throw Error('step limit');
};

// Subleq: each instruction is made of three addresses. It subtracts the first cell from the second one and
// jumps to the third address if the result is not positive; -1 as second address is the output.
const subleq = (program, combine = (b, a) => b - a) => {
  const memory = [...program];
  let next = 0, out = '';
  for (let steps = 0; next >= 0; steps++) {
    if (steps > STEP_LIMIT) throw Error('step limit');
    const [a, b, jump] = memory.slice(next, next + 3);
    next += 3;
    if (b === -1) out += String.fromCharCode(memory[a]);
    else if (!(a in memory) || !(b in memory)) throw Error('unknown address');
    else {
      memory[b] = combine(memory[b], memory[a]);
      if (memory[b] <= 0) next = jump;
    }
  }
  return out;
};

// Chicken: `lengths` is the number of words on each line. The stack also holds the program, and the comparison
// is that of JavaScript, the language of the original interpreter.
const chicken = lengths => {
  const stack = [null, '', ...lengths, 0];
  stack[0] = stack;
  const pop = () => stack.pop();
  const operations = { 2: (a, b) => a + b, 3: (a, b) => a - b, 4: (a, b) => a * b, 5: (a, b) => a == b };
  let next = 2;
  for (let steps = 0; stack[next]; steps++) {
    if (steps > STEP_LIMIT) throw Error('step limit');
    const operation = stack[next++];
    if (operation === 1) stack.push('chicken');
    else if (operation in operations) {
      const b = pop();
      stack.push(operations[operation](pop(), b));
    } else if (operation === 6) {
      const from = stack[stack[next++]];
      stack.push(from[pop()]);
    } else if (operation === 7) {
      const address = pop();
      stack[address] = pop();
    } else if (operation === 8) {
      const offset = pop();
      if (pop()) next += offset;
    } else if (operation === 9) stack.push(String.fromCharCode(pop()));
    else stack.push(operation - 10);
  }
  return String(stack.at(-1));
};

// Programs that are also JavaScript: they run for real, in a separate context with only console.log and `globals`.
const runJavaScript = (source, globals = {}) => {
  const lines = [];
  runInNewContext(source, { console: { log: text => lines.push(text) }, ...globals }, { timeout: 10000 });
  return lines.join('\n');
};

// Languages on a grid, or on a single line: a pointer starts at the top left, goes right and runs a command for each character.
// The commands get the state, where they can change the position, the direction and the stack. Between two quotes the characters
// are pushed. Without `wrap` the program ends at the edge. An unknown character is an error.
const walk = (source, commands, { quote = '"', wrap = true, x = 0, y = 0 } = {}) => {
  const lines = source.replace(/\n$/, '').split('\n').map(line => [...line]);
  const width = Math.max(...lines.map(line => line.length)), height = lines.length;
  const state = {
    x, y, dx: 1, dy: 0, stack: [], out: '', running: true, at: (x, y) => lines[y]?.[x] ?? ' ',
    turn(dx, dy) { state.dx = dx; state.dy = dy; },
    move() {
      state.x += state.dx;
      state.y += state.dy;
      if (wrap) {
        state.x = (state.x + width) % width;
        state.y = (state.y + height) % height;
      } else if (state.x < 0 || state.y < 0 || state.x >= width || state.y >= height) state.running = false;
    },
    pop() {
      if (!state.stack.length) throw Error('empty stack');
      return state.stack.pop();
    },
    print() { state.out += String.fromCodePoint(state.pop()); },
  };
  let quoted = false;
  for (let steps = 0; state.running; steps++) {
    if (steps > STEP_LIMIT) throw Error('step limit');
    const command = state.at(state.x, state.y);
    if (command === quote) quoted = !quoted;
    else if (quoted) state.stack.push(command.codePointAt(0));
    else if (Object.hasOwn(commands, command)) commands[command](state);
    else if (command !== ' ') throw Error('unknown command ' + command);
    if (state.running) state.move();
  }
  return state.out;
};

module.exports = {
  STEP_LIMIT, mustMatch, captured, sequence, literals, decimals, hexadecimals, binaries, reversedString, repeated, collect,
  codeList, fromBits, popFrom, builtIn, atomicNumber, matchBrackets, brainfuck, dialect, phrases, accumulator, tapeText,
  befunge, walk, subleq, chicken, runJavaScript,
};
