'use strict';
// Interpreters for the programs in esolang/w. The README links the page with the rules of each language.
const { mustMatch, sequence, decimals, brainfuck, dialect } = require('../lib/helpers.js');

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
};
