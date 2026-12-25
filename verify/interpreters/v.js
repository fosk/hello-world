'use strict';
// Interpreters for the programs in esolang/v. The README links the page with the rules of each language.
const { STEP_LIMIT, mustMatch, captured, decimals, reversedString, popFrom } = require('../lib/helpers.js');

module.exports = {
  // Varnand
  'hello-varnand.varnand': source => {
    const s = source.replace(/[^!%POI0-9A-Fa-z=]/g, '');
    let i = 0, out = '';
    const v = {};
    const ex = () => {
      const x = s[i++];
      if (x === undefined) throw Error('unexpected end');
      if (x === '!') {
        const a = ex(), b = ex();
        return 255 & ~(a & b);
      }
      if (x === '%') {
        const a = ex(), b = ex() % 8;
        return 255 & ((a << b) | (a >> (8 - b)));
      }
      if (x === 'P') {
        const a = ex();
        out += String.fromCharCode(a);
        return a;
      }
      if (x === 'O') {
        const a = ex();
        out += a;
        return a;
      }
      if (x === '=') {
        const n = s[i++];
        if (!/[a-z]/.test(n)) throw Error('unexpected name');
        return v[n] = ex();
      }
      if (/[0-9A-F]/.test(x)) return parseInt(x, 16);
      if (/[a-z]/.test(x)) return v[x] || 0;
      throw Error('unexpected ' + x);
    };
    while (i < s.length) ex();
    return out;
  },

  // Verbose
  'hello-verbose.verbose': source => {
    const values = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    const push = /^PUT THE NUMBER ([IVXLCDM]+) ONTO THE TOP OF THE PROGRAM STACK$/;
    const print =
      'GET THE TOP ELEMENT OF THE STACK AND CONVERT IT TO AN ASCII CHARACTER AND OUTPUT IT ' +
        'FOR THE CURRENT PERSON USING THIS PROGRAM TO SEE';
    let value = 0, out = '';
    for (const line of source.split('\n')) {
      if (line === print) out += String.fromCharCode(value);
      else {
        const digits = [...mustMatch(line, push)[1]].map(x => values[x]);
        value = digits.reduce((sum, digit, i) => sum + (digits[i + 1] > digit ? -digit : digit), 0);
      }
    }
    return out;
  },

  // Virgo
  'hello-virgo.virgo': source => {
    const m = source.match(/^((?:push \S+\n)+)alloc myStr\npoparr myStr\npush myStr\ncall cout\.\s*$/);
    return m[1].trim()
      .split('\n')
      .map(l => {
        const w = l.slice(5);
        const k = w.match(/^_ch(\d+)$/);
        return k ? String.fromCharCode(+k[1]) : w;
      })
      .join('');
  },

  // VirtualGameCard
  'hello-virtualgamecard.virtualgamecard': source => {
    const sw = {}, ac = {};
    let inv = [], out = '';
    for (const l of source.split('\n')) {
      let m;
      if (m = l.match(/^mkcard (.)$/)) inv.push(m[1]);
      else if (m = l.match(/^buysw (\w+)$/)) sw[m[1]] = [];
      else if (m = l.match(/^insert (.) (\w+)$/)) {
        const i = inv.indexOf(m[1]);
        if (i < 0) throw Error('unknown command ' + l);
        inv.splice(i, 1);
        sw[m[2]].push(m[1]);
      } else if (m = l.match(/^register (\w+)$/)) ac[m[1]] = [];
      else if (m = l.match(/^link (\w+) (\w+)$/)) ac[m[2]].push(m[1]);
      else if (m = l.match(/^playsw (\w+)$/)) out += ac[m[1]].map(x => sw[x].join('')).join('');
      else throw Error('unknown command ' + JSON.stringify(l));
    }
    return out;
  },

  // Vitsy
  'hello-vitsy.vt': reversedString(/^"([^"]*)"Z$/),

  // Voclex
  'hello-voclex.voclex': source =>
    mustMatch(source, /^main\{\n(?:rem\(.*\);\n)*outputln\((.*)\);\n\}$/)[1].replace(/\$COM\$/g, ',') + '\n',

  // vowels
  'hello-vowels.vowels': source => {
    let v = 0, out = '';
    for (let l of source.split('\n')) {
      l = l.trim();
      if (!l || l[0] === ':' || l === 'point') continue;
      const m = l.match(/^ass(i+)gn$/);
      if (m) v = m[1].length - 1;
      else if (l === 'charprint') out += String.fromCharCode(v);
      else throw Error('unexpected ' + l);
    }
    return out;
  },

  // Versert
  'hello-versert.versert': source => {
    const lines = source.trimEnd().split('\n').map(line => [...line].map(x => x.charCodeAt(0)));
    const width = Math.max(...lines.map(line => line.length)), height = lines.length;
    let x = 0, y = 0, dx = 1, dy = 0, px = 0, py = 0, a = 0, b = 0, out = '';
    const move = () => {
      x = (x + dx + width) % width;
      y = (y + dy + height) % height;
    };
    for (let steps = 0; steps < STEP_LIMIT; steps++) {
      const command = String.fromCharCode(lines[y][x] ?? 32);
      if (/\d/.test(command)) a = +command;
      else if (command === '+') b += a;
      else if (command === '-') b -= a;
      else if (command === '*') b *= a;
      else if (command === '~') [a, b] = [b, a];
      else if (command === '/') [dx, dy] = [-dy, -dx];
      else if (command === '\\') [dx, dy] = [dy, dx];
      else if (command === '@') return out;
      else if (command === '#') { if (!b) move(); }
      else if (command === '.') out += String.fromCharCode(a & 255);
      else if (command === '{') b = lines[py]?.[px] ?? 32;
      else if (command === '|') [px, py] = [px + a, py + b];
      else if (command === '}') lines[py][px] = b & 255;
      else if (command !== ' ') throw Error('unknown command ' + command);
      move();
    }
    throw Error('step limit');
  },

  // VoidPtr
  'hello-voidptr.vptr': source => {
    const names = {};
    const text = source.replace(/#stream (\d+) "([^"]*)" ((?:\$\d+ )*)#end/, (m, start, string, others) =>
      [...[...string].map(x => x.charCodeAt(0)), ...others.match(/\d+/g)].map((value, i) => `$${value} -> ${+start + i}`).join('\n'))
      .replace(/#def (\w+)\s+(\d+) #end/g, (m, name, value) => { names[name] = value; return ''; });
    const instructions = [], labels = {};
    for (const line of text.split('\n').map(line => line.trim()).filter(Boolean)) {
      const full = line.replace(/(?<!['_])\b[a-z]\w*/g, word => names[word] ?? word).replace(/\$ /g, '$');
      const label = full.match(/^(_\w+)$/), jump = full.match(/^(\?.*) ('\w+)$/);
      if (label) labels[label[1]] = instructions.length;
      else instructions.push(...jump ? jump.slice(1) : [full]);
    }
    const memory = [], address = x => x[0] === '[' ? memory[x.slice(1, -1)] ?? 0 : +x;
    const value = x => x[0] === '$' ? +x.slice(1) : memory[address(x)] ?? 0;
    const operations = { '&': (a, b) => a & b, '|': (a, b) => a | b, '^': (a, b) => a ^ b, '<': (a, b) => a << b, '>': (a, b) => a >> b };
    let out = '';
    for (let i = 0, steps = 0; i < instructions.length; i++) {
      if (steps++ > STEP_LIMIT) throw Error('step limit');
      const line = instructions[i];
      if (line[0] === "'") {
        if (!(line.slice(1) in labels)) throw Error('unknown label ' + line);
        i = labels[line.slice(1)] - 1;
      } else if (line[0] === '?') { // skips the next instruction if the value is not zero
        if (value(line.slice(2))) i++;
      } else {
        const [, a, operator, b, to] = mustMatch(line, /^(\S+)(?: ([&|^<>]) (\S+))?\s+-> (\S+)$/);
        memory[address(to)] = (operator ? operations[operator](value(a), value(b)) : value(a)) & 255;
        // writing to the address 0 calls the system: 2 prints the character at the address that is in 1
        if (memory[0] === 2) out += String.fromCharCode(value(`${memory[1]}`));
        else if (memory[0]) throw Error('unknown system call');
        memory[0] = 0;
      }
    }
    return out;
  },

  // Velocityfuck
  'hello-velocityfuck.velocityfuck': source => {
    const cells = {};
    let pointer = 0, velocity = 0, out = '';
    for (const x of source) {
      if (!'<>+-.~'.includes(x)) continue;
      pointer += velocity;
      if (x === '>') velocity++;
      else if (x === '<') velocity--;
      else if (x === '+') cells[pointer] = (cells[pointer] || 0) + 1;
      else if (x === '-') cells[pointer] = (cells[pointer] || 0) - 1;
      else if (x === '.') out += String.fromCharCode(cells[pointer]);
    }
    return out;
  },

  // VD3
  'hello-vd3.vd3': source => source.trim().split('\n').map(line => {
    const [, x, y, z] = mustMatch(line, /^OUT<-(-?\d+)\^(-?\d+)\^(-?\d+)$/).map(Number);
    return String.fromCharCode(x + y + z);
  }).join(''),

  // Vertical
  'hello-vertical.vrt': source => {
    const stack = [], pop = popFrom(stack);
    let register = 0, out = '';
    for (const x of source) {
      if (x === '1') register++;
      else if (x === '|') register--;
      else if (x === ')') register = 0;
      else if (x === 'l') stack.push(register);
      else if (x === 'I') pop();
      else if (x === '!') out += String.fromCharCode(stack.at(-1));
    }
    return out;
  },

  // VNL
  'hello-vnl.vnl': captured(/^print\("(.*)"\)\n$/),

  // VBasicDellExp J#
  'hello-vbasicdellexp-jsharp.vbdjs': captured(/^base J# \{\n    result\("(.*)"\)\n\}\n$/),

  // VarStack
  'hello-varstack.varstack': captured(/^hello;"(.*);halt\n$/),

  // Vanhauser
  'hello-vanhauser.vanhauser': decimals(/set a (\d+)\noat a\n?/),

  // VFUSL
  'hello-vfusl.vfusl': captured(/^\|(.*)\| print\n$/),
};
