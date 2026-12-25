'use strict';
// Interpreters for the programs in esolang/z. The README links the page with the rules of each language.
const { mustMatch, captured, dialect, accumulator } = require('../lib/helpers.js');

module.exports = {
  // Zalgo
  'hello-zalgo.zalgo': source => {
    const C = [...source.trim()];
    const s = [];
    let out = '';
    const cl = [];
    for (const x of C) {
      const k = x.codePointAt(0);
      if (k >= 0x300 && k <= 0x36f) cl[cl.length - 1].push(k);
      else cl.push([]);
    }
    for (const g of cl) {
      const low = k => [0x325, 0x34d, 0x31d, 0x31e].includes(k) || (k >= 0x316 && k <= 0x333);
      const top = g.filter(k => !low(k)).reverse(), bot = g.filter(low);
      let h = '';
      for (const k of top) {
        if (k <= 0x30f) h += (k - 0x300).toString(16);
        else if (k === 0x310) {
          s.push(h ? parseInt(h, 16) : 0);
          h = '';
        } else throw Error('unknown mark ' + k.toString(16));
      }
      if (h) throw Error('pending digits');
      for (const k of bot) {
        if (k === 0x31d) {
          if (!s.length) throw Error('empty stack');
          out += String.fromCharCode(s.pop());
        } else throw Error('unexpected mark below ' + k.toString(16));
      }
    }
    return out;
  },

  // 这不是编程语言！
  'hello-zhe-bushi-biancheng-yuyan.zbby': dialect({ 语: '>', 程: '<', 这: '+', 不: '-', 编: '.', 言: '[', '！': ']' }),

  // 只因你太美
  'hello-zhiyin-ni-taimei.zhiyinnitaimei': dialect({ 只因: '>', 你: '<', 太: '+', 美: '-', 跳: '.', RAP: '[', 篮球: ']' }, 'word'),

  // zzz
  'hello-zzz.zzz': dialect(
    { zz: '>', '-zz': '<', z: '+', '-z': '-', zzz: '.', '-zzz': ',', 'z+z': '[', 'z-z': ']' }, 'word',
  ),

  // Zhang Lang
  'hello-zhang-lang.zhang': source => dialect(
    { 111: ',', 110: '.', 101: ']', 100: '[', '011': '>', '010': '<', '001': '-', '000': '+' }, 3,
  )(source.replaceAll('Zhang', '1').replaceAll('Lu', '0')),

  // ZTOALC L
  'hello-ztoalc-l.ztoalc': source => {
    const lines = ['', ...source.split('\n')];
    let line = Number(lines[1]), out = '';
    while (line !== 1) {
      if (lines[line]) out += String.fromCharCode(Number(mustMatch(lines[line], /^print (\d+)$/)[1]));
      line = line % 2 ? line * 3 + 1 : line / 2;
    }
    return out;
  },

  // Зсруська bf
  'hello-zsruska-bf.zsruska': dialect({
    'управа': '>', 'улева': '<', 'ікремед': '+', 'дєкремед': '-', 'вивід': '.', 'уввід': ',', 'Пачак': '[',
    'Кінць': ']',
  }, 'word'),

  // Zidryx myno
  'hello-zidryx-myno.zidryx': source => {
    const code = source.trimEnd(), shift = 26 - code.length % 26;
    const python = code.replace(/[a-z]/gi, letter => {
      const first = letter < 'a' ? 65 : 97;
      return String.fromCharCode((letter.charCodeAt(0) - first + shift) % 26 + first);
    });
    return mustMatch(python, /^print\("(.*)"\)$/)[1];
  },

  // Zidsho
  'hello-zidsho.zidsho': accumulator({ increment: 'i', decrement: 'd', print: 'o' }),

  // ZeptoBasic
  'hello-zeptobasic.zeptobasic': captured(/^print "(.*)"\n$/),

  // 中文（繁體，台灣）
  'hello-zhongwen-taiwan.zhongwentw': captured(/^輸出 "(.*)"\n$/),

  // ZecZec
  'hello-zeczec.zeczec': source => {
    // The slash escapes the character after it.
    const text = mustMatch(source, /^\(((?:\/.|[^/,()])*)\)\n$/)[1];
    return text.replace(/\/(.)/g, '$1');
  },
};
