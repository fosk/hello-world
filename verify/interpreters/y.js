'use strict';
// Interpreters for the programs in esolang/y. The README links the page with the rules of each language.
const { mustMatch, captured, sequence, hexadecimals, binaries, popFrom, brainfuck } = require('../lib/helpers.js');

module.exports = {
  // Yaren
  'hello-yaren.yaren': source => {
    const m = {};
    let p = 0, out = '';
    for (const x of source) {
      if (x === '+') {
        m[p] = 1 - (m[p] || 0);
        p++;
      } else if (x === '-') p--;
      else if (x === '.') {
        let v = 0;
        for (let i = 0; i < 8; i++) v |= (m[p + i] || 0) << i;
        out += String.fromCharCode(v);
      } else if ('[]<>,'.includes(x)) throw Error('unsupported command');
    }
    return out;
  },

  // YASBL
  'hello-yasbl.yasbl': source =>
    source.split('\n').map(l => {
      const m = l.match(/^0(i+)o$/);
      return String.fromCodePoint(m[1].length);
    }).join(''),

  // YEOOIIOOIOA
  'hello-yeooiiooioa.yeooiiooioa': source => hexadecimals(/([0-9a-f]{2})/)(mustMatch(source, /^H1(.*)$/)[1]),

  // Yes/No
  'hello-yes-no.yesno': source => {
    const w = source.trim().split(/\s+/);
    let a = 0, out = '';
    for (let i = 0; i + 1 < w.length; i += 2) {
      const k = (w[i] === 'Yes' ? '1' : '0') + (w[i + 1] === 'Yes' ? '1' : '0');
      if (k === '11') a++;
      else if (k === '10') {
        out += String.fromCharCode(a);
        a = 0;
      } else if (k === '00') return out;
      else throw Error('unexpected jump');
    }
    throw Error('the program does not end');
  },

  // You are Reading the Name of this Esolang
  'hello-you-are-reading-the-name-of-this-esolang.youarereading': source => {
    // "0" is not a well-formed program, so it halts at once and its result is a 1.
    const text = source.trim().replaceAll('[0]', '1');
    const codes = { 1: '+', '000': '-', '010': '>', '011': '<', '0011': ']', '00100': '[', '001010': '.', '0010110': ',' };
    return brainfuck(sequence(/1|000|010|0011|00100|001010|0010110|011/, m => codes[m[0]])(text));
  },

  // YAASEL
  'hello-yaasel.yaasel': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const x of source) {
      if (x === '*') stack.push(0);
      else if (x === '+') stack.push(pop() + 1);
      else if (x === '-') stack.push(pop() - 1);
      else if (x === '#') pop();
      else if (x === '%') out += String.fromCharCode(stack.at(-1));
      else if (/\S/.test(x)) throw Error('unsupported instruction ' + x);
    }
    return out;
  },

  // Yo
  'hello-yo.yo': source => {
    const lines = source.trim().split('\n').map(line => line.trim()), text = lines.splice(4, 1)[0];
    const frame = 'This is Yo!|Yo uses the STD!|Hey Yo give me STD!|Ya. Print me something!|Yeah. This was Yo!';
    if (lines.join('|') !== frame) throw Error('unexpected program');
    return mustMatch(text, /^"(.*)"!$/)[1];
  },

  // Yourlang
  'hello-yourlang.yourlang': captured(/^"(.*)"\n$/),

  // Yuij
  'hello-yuij.yuij': captured(/^\|(.*)\|\n$/),

  // Yael
  'hello-yael.yael': source => binaries(/0000 000 ([01]{8})\n1101 001 000\n?/)(mustMatch(source, /^([^]*)1111\n$/)[1]),
};
