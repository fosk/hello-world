'use strict';
// Interpreters for the programs in esolang/w. The README links the page with the rules of each language.
const { mustMatch, captured, sequence, decimals, brainfuck, dialect, walk } = require('../lib/helpers.js');

module.exports = {
  // Waïdyoudoudat
  'hello-waidyoudoudat.waidyoudoudat': source =>
    mustMatch(source, /^INSERT TO CONSOLE AS ASCII: ([\d ]+)\n\nEXIT THE PROGRAM:$/)[1].split(' ')
      .map(x => String.fromCharCode(+x))
      .join(''),

  // WASD
  'hello-wasd.wasd': dialect({ w: '+', s: '-', e: '.', d: '>' }),

  // Wasm
  'hello-wasm.wasm': dialect(
    { Right: '>', Left: '<', Inc: '+', Dec: '-', OutUnicode: '.', While: '[', EndWhile: ']' },
    'word'
  ),

  // Wheel
  'hello-wheel.wlang': decimals(/C(\d+)/),

  // When The
  'hello-when-the.whenthe': source => decimals(/#(\d+)/)(mustMatch(source, /^(.*)\(_&$/)[1]),

  // Whendo
  'hello-whendo.whendo': source => {
    let a = 0, out = '';
    const L = source.split('\n').map(l => mustMatch(l, /^a==(\d+)=>a\+=1=>(\d+)$/));
    for (const m of L) {
      if (+m[1] !== a) throw Error('wrong order');
      a++;
      out += String.fromCharCode(+m[2]);
    }
    return out;
  },

  // ;)
  'hello-wink.wink': source => {
    let out = '';
    for (const s of source.split(',').filter(x => x)) {
      let v = 0;
      const m = s.match(/^\.((?::\+\)?)+)#$/);
      if (!m) throw Error('unknown command ' + s);
      for (const t of m[1].match(/:\+\)?/g)) v = v * 2 + (t.length === 3 ? 1 : 0);
      out += String.fromCodePoint(v);
    }
    return out;
  },

  // Word!CPU
  'hello-word-cpu.wordcpu': source => {
    const M = source.trim().split(/\s+/).map(x => parseInt(x, 16));
    let ip = 0, p = 0, out = '', steps = 0;
    while (true) {
      if (++steps > 9999) throw Error('unexpected loop');
      if (ip < 0 || ip >= M.length) return out;
      const a = M[ip], b = M[ip + 1];
      if (a < 32) {
        ip = a * 256 + b;
        continue;
      }
      const op = a >> 4, x = (a >> 3) & 1;
      if (a & 7) throw Error('pointer out of range');
      if (op === 4) p += b;
      else if (op === 8 && x && b === 2) out += String.fromCharCode(M[p]);
      else if (op === 6 && x) {
        if (M[p]) {
          ip -= 2 * b;
          continue;
        }
      } else if (op === 11) {
        if (p & 255) {
          ip -= 2 * b;
          continue;
        }
      } else throw Error('unexpected ' + op);
      ip += 2;
    }
  },

  // Wordfuck
  'hello-wordfuck.wordfuck': source =>
    brainfuck(
      source.split(/\s+/).map(word => {
        const command = ({ 2: '.', 3: '-', 4: '+', 5: ',', 6: '>', 7: '<', 8: '[', 9: ']' })[word.length];
        if (!command) throw Error('unknown word ' + word);
        return command;
      }).join('')
    ),

  // wsad
  'hello-wsad.wsad': dialect({ sd: '>', sa: '<', ww: '+', ws: '-', ss: '.', wa: '[', wd: ']' }, 2),

  // WCDA
  'hello-wcda.wcda': source => {
    let string, out = '', rest = source.trimEnd();
    while (rest) {
      const [all, text] = mustMatch(rest, /^(?:"|O|“([^”]*)”)/);
      if (text !== undefined) string += text;
      else if (all === '"') string = '';
      else out += string;
      rest = rest.slice(all.length);
    }
    return out;
  },

  // Windows 1.0
  'hello-windows-1.0.win1': dialect(
    {
      Paint: '>', Notepad: '<', Terminal: '+', Clock: '-', Write: '.', Calendar: ',', Calculator: '[', Reversi: ']',
    }, 'line',
  ),

  // WsFuck
  'hello-wsfuck.wsfuck': source => dialect(
    { '000': '+', '001': '-', '010': '>', '011': '<', 100: '.', 101: ',', 110: '[', 111: ']' }, 3,
  )(source.replaceAll('\n', '0').replaceAll(' ', '1')),

  // Woodchuck
  'hello-woodchuck.woodchuck': source => sequence(/(\++)\.\s*/, m => String.fromCharCode(m[1].length))(source),

  // What Mains Numbers?
  'hello-what-mains-numbers.whatmainsnumbers': source => {
    let out = '';
    for (let i = 0; i < source.length; i++) {
      if (source[i] === '!') return out;
      if (source[i] === '>') i++;
      else if ('@?<%*-_'.includes(source[i])) throw Error('unsupported command ' + source[i]);
      out += source[i];
    }
    return out;
  },

  // Writeover
  'hello-writeover.writeover': source => mustMatch(source, /^([^{}|`$\\]+)\n$/)[1],

  // Waterfall
  'hello-waterfall.waterfall': source => {
    const cells = {};
    let a = 0, b = 0, pointer = 0, out = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === 'A') a++;
      else if (x === 'a') a--;
      else if (x === 'B') b++;
      else if (x === 'b') b--;
      else if (x === '+') cells[pointer] = (cells[pointer] || 0) + a;
      else if (x === '-') cells[pointer] = (cells[pointer] || 0) - a;
      else if (x === '>') pointer += b;
      else if (x === '<') pointer -= b;
      else if (x === '.') out += String.fromCodePoint(cells[pointer]);
      else throw Error('unsupported command ' + x);
    }
    return out;
  },

  // wepmlrio
  'hello-wepmlrio.wepmlrio': dialect({ r: '>', l: '<', p: '+', m: '-', o: '.', I: ',', w: '[', e: ']' }),

  // Waermlon
  'hello-waermlon.waermlon': dialect({ w: '>', a: '<', e: '+', r: '-', m: '.', l: ',', o: '[', n: ']' }),

  // WholesomeFuck
  'hello-wholesomefuck.wholesome': dialect({ ':>': '>', ':<': '<', ':>>': '+', ':<<': '-', ';<<': '.', ';>>': ',', ';<': '[', ';>': ']' }, 'word'),

  // Whole
  'hello-whole.whole': captured(/^q\*"(.*)"\*\n$/),

  // water
  'hello-water.water': source => {
    let top, variable, out = '';
    for (const line of source.trimEnd().split('\n')) {
      if (line[0] === ';' && line.length === 2) top = line[1];
      else if (line === ')1##') variable = top;
      else if (line === '%#)1') out += variable;
      else throw Error('unknown command ' + line);
    }
    return out;
  },

  // Wireless Coolbeans
  'hello-wireless-coolbeans.wcoolbeans': captured(/^> &(.*)& \$\n$/),

  // 文言Python
  'hello-wenyan-python.wenyanpy': source => {
    const [, words] = mustMatch(source, /^曰三詞之合：([^、]+、[^、]+、[^、]+)\n$/);
    return words.split('、').map(word => word === '空之' ? ' ' : word).join('');
  },

  // WII2D
  'hello-wii2d.wii2d': source => {
    const lines = source.split('\n'), y = lines.findIndex(line => line.includes('!')), x = lines[y].indexOf('!');
    let value = 0;
    const commands = {
      '>': s => s.turn(1, 0), '<': s => s.turn(-1, 0), '^': s => s.turn(0, -1), v: s => s.turn(0, 1),
      '+': () => value++, '-': () => value--, '*': () => { value *= 2; }, s: () => { value *= value; }, '/': () => { value /= 2; },
      '~': s => { s.out += String.fromCharCode(value); }, '.': s => { s.running = false; },
    };
    for (let i = 0; i < 10; i++) commands[i] = () => { value = i; };
    return walk(source, commands, { x, y: y - 1 });
  },

  // WarioLang
  'hello-wariolang.wariolang': captured(/^Set Prompt to "(.*)"\n$/),

  // Wikitext (esolang)
  'hello-wikitext-esolang.wikitextlang': captured(/^\[\[(.*)\]\]\{\{WIP\}\}\n$/),

  // WibuScript
  'hello-wibuscript.wibuscript': captured(/^mite\("(.*)"\)\n$/),

  // W (A)
  'hello-w-a.wlang': captured(/^(.*)"\n$/),

  // WY-Anglis
  'hello-wy-anglis.wyanglis': captured(/^I have a string\. It is \*"(.*)"\*\. Output it\.\n$/),

  // WLWLWL
  'hello-wlwlwl.wlwlwl': captured(/^OnceUponATime\n"(.*)"\nWereTheWordsOf OutputString\nToFind OutputString\n$/),

  // WaidWmy
  'hello-waidwmy.waidwmy': captured(/^I AM GOING TO SAY "(.*)" BECAUSE I CAN\n$/),

  // Where is my esolang?
  'hello-where-is-my-esolang.wimesolang': decimals(/I've forgot where I put my \w+ for the (\d+)(?:st|nd|rd|th) time!\nwait\. is my mobile here\?\n?/),

  // Whirl: 1 turns the active ring, 0 reverses it and two zeros in a row run its command and activate the other ring
  'hello-whirl.whirl': source => {
    const program = source.replace(/[^01]/g, ''), memory = {}, rings = [0, 1].map(() => ({ at: 0, step: 1, value: 0 }));
    const [operations, math] = rings;
    let pointer = 0, next = 0, active = 0, ready = false, out = '', running = true;
    const cell = () => memory[pointer] ?? 0;
    const jump = () => { next += operations.value - 1; };
    const commands = [[
      () => {}, () => { running = false; }, () => { operations.value = 1; }, () => { operations.value = 0; },
      () => { operations.value = cell(); }, () => { memory[pointer] = operations.value; }, jump, () => { pointer += operations.value; },
      () => { operations.value = cell() ? operations.value & 1 : 0; }, () => { if (cell()) jump(); },
      () => { if (operations.value) out += cell(); else memory[pointer] = 0; },
      () => { if (operations.value) out += String.fromCharCode(cell()); else memory[pointer] = 0; },
    ], [
      () => {}, () => { math.value = cell(); }, () => { memory[pointer] = math.value; }, () => { math.value += cell(); },
      () => { math.value *= cell(); }, () => { math.value = Math.trunc(math.value / cell()); }, () => { math.value = 0; },
      () => { math.value = +(math.value < cell()); }, () => { math.value = +(math.value > cell()); },
      () => { math.value = +(math.value === cell()); }, () => { math.value = +!math.value; }, () => { math.value = -math.value; },
    ]];
    for (let steps = 0; running && next >= 0 && next < program.length; steps++) {
      if (steps > 1e6) throw Error('step limit');
      const ring = rings[active];
      if (program[next++] === '1') {
        ring.at = (ring.at + ring.step + 12) % 12;
        ready = false;
      } else {
        ring.step = -ring.step;
        if (ready) {
          commands[active][ring.at]();
          active = 1 - active;
        }
        ready = !ready;
      }
    }
    return out;
  },
};
