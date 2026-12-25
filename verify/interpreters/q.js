'use strict';
// Interpreters for the programs in esolang/q. The README links the page with the rules of each language.
const { STEP_LIMIT, mustMatch, captured, sequence, reversedString, fromBits, popFrom, brainfuck } = require('../lib/helpers.js');

module.exports = {
  // Qoibl
  'hello-qoibl.qoibl': sequence(/tt ([ye]+) tt(?:\n|$)/, m =>
    String.fromCharCode(parseInt(m[1].replace(/y/g, 1).replace(/e/g, 0), 2))),

  // Quassaunt
  'hello-quassaunt.quassaunt': source => {
    const s = [];
    let out = '';
    for (const t of source.trim().split(/\s+/)) {
      if (t.startsWith('@@')) s.push(t.slice(2));
      else if (t === '%%Obtain') {
        if (s.pop() !== '[Whitespace]') throw Error('undefined variable');
        s.push(' \t\n\r');
      } else if (t === '%%Head') s.push(s.pop()[0]);
      else if (t === '%%Concatenate') {
        const b = s.pop(), a = s.pop();
        s.push(a + b);
      } else if (t === '%%Printtoconsole') out += s.pop();
      else throw Error('unexpected ' + t);
    }
    return out;
  },

  // Queen
  'hello-queen.queen': source => {
    const q = [];
    let out = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === '#') q.push(1);
      else if (x === ':') q.push(q.at(-1));
      else if (x === '+') q.push(q.pop() + q.pop());
      else if (x === '.') out += String.fromCodePoint(q.pop());
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // ?!
  'hello-question-bang.questionbang': source => {
    // "?" goes to the next command and "!" adds it to the program
    let command = 0;
    return brainfuck(
      sequence(/(\?*)!/, m => {
        command = (command + m[1].length) % 8;
        return '+-,.<>[]'[command];
      })(source.replace(/\s/g, ''))
    );
  },

  // QuineFuck
  'hello-quinefuck.quinefuck': source => brainfuck(source, { print: true }),

  // Quipu
  'hello-quipu.quipu': source => {
    const L = source.split('\n');
    if (L.pop() !== '/\\') throw Error('unexpected output');
    let s = '';
    for (const k of L) {
      if (k === '\\n') s += '\n';
      else s += mustMatch(k, /^'(.)$/)[1];
    }
    return s;
  },

  // Qwerty
  'hello-qwerty.qwertyp': reversedString(/^"([^"]*)":!\[;=:!\]$/),

  // Qwertycode
  'hello-qwertycode.qwertycode': sequence(/BA\((\d+)\)(?:B\.|#B\.#\((\d+)\))\n?/, m =>
    String.fromCharCode(+m[1]).repeat(+(m[2] || 1))),

  // QWERTYUIOP
  'hello-qwertyuiop.qwertyuiop': source => {
    let v = 0, out = '', last = '';
    const ex = x => {
      if (x === 'Q') out += String.fromCharCode(v);
      else if (x === 'W') v = 0;
      else if (x === 'E') v++;
      else if (x === 'R') v += 10;
      else if (x === 'T') v += 100;
      else if (x === 'Y') v--;
      else if (x === 'U') v -= 10;
      else if (x === 'I') v -= 100;
      else throw Error('unexpected ' + x);
    };
    for (const x of source) {
      if (x === 'F') return out;
      const n = ({ G: 2, H: 3, J: 4, K: 10 })[x];
      if (n) {
        for (let i = 0; i < n; i++) ex(last);
      } else {
        ex(x);
        last = x;
      }
    }
    throw Error('missing F');
  },

  // QWOP
  'hello-qwop.qwop': sequence(/P(.)/, m => m[1]),

  // Quiner
  'hello-quiner.quiner': source => {
    // two queues, one with the code and the other with the data, that swap when the code ends
    let code = { text: source.trimEnd(), next: 0 }, data = { text: '', next: 0 }, out = '';
    for (let steps = 0; ; steps++) {
      if (steps > STEP_LIMIT) throw Error('step limit');
      if (code.next >= code.text.length) {
        if (data.next >= data.text.length) return out;
        [code, data] = [data, code];
        continue;
      }
      const [all, number, x] = code.text.slice(code.next).match(/^(\d*)(.?)/s), n = number ? +number : 1;
      code.next += all.length;
      if (x === '>') {
        data.text += code.text.slice(code.next, code.next + n);
        code.next += n;
      } else if (x === '.') {
        out += data.text.slice(-n);
        data.text = data.text.slice(0, -n);
      } else throw Error('unknown command ' + x);
    }
  },

  // QwertyScript
  'hello-qwertyscript.qwertyscript': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const [token] of source.matchAll(/Q[QWERTYUIOP]|[WTUR]/g)) {
      if (token[0] === 'Q') stack.push('QWERTYUIOP'.indexOf(token[1]));
      else if (token === 'W') pop();
      else if (token === 'T') stack.push(pop() + pop());
      else if (token === 'U') stack.push(pop() * pop());
      else out += String.fromCharCode(stack.at(-1));
    }
    return out;
  },

  // Quell
  'hello-quell.quell': source => {
    const cells = {};
    return source.trim().split('\n').map(line => {
      const [, name, cell, value] = mustMatch(line, /^(SET|OUT) (\d+)(?: (\d+))?$/);
      if (name === 'OUT') return String.fromCharCode(cells[cell]);
      cells[cell] = Number(value);
      return '';
    }).join('');
  },

  // ? $51=
  'hello-question-dollar-51.q51': captured(/^\$\? 5 (.*) 5\n$/),

  // Quest
  'hello-quest.quest': captured(/^(.*)\/\n$/),

  // QuirkLang
  'hello-quirklang.quirklang': captured(/^@start\n@print "(.*)"\n@end\n$/),

  // Quinish
  'hello-quinish.quinish': source => source.replace(/\$.*?\\/gs, ''),

  // Qwote
  'hello-qwote.qwote': source => fromBits(source.replace(/\s/g, '').replaceAll('"', '0').replaceAll("'", '1'), 8),

  // QuickLang
  'hello-quicklang.quicklang': captured(/^\.out:"(.*)";\.end;\n$/),

  // Q47
  'hello-q47.q47': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const x of source.replace(/\s/g, '')) {
      if (/\d/.test(x)) stack.push(+x);
      else if (x === '+') stack.push(pop() + pop());
      else if (x === '*') stack.push(pop() * pop());
      else if (x === '@') out += String.fromCharCode(pop());
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // queue-based esolang
  'hello-queue-based-esolang.queueesolang': source => {
    const queue = [];
    return sequence(/p(.)|Q/, ([, character]) => {
      if (character) queue.push(character);
      else if (!queue.length) throw Error('empty queue');
      return character ? '' : queue.shift();
    })(source);
  },

  // Quudo
  'hello-quudo.quudo': captured(/^&\("(.*)"\)\ncall\(1\)\nmovargs\(\*0\)\nrun\(\)\n$/),

  // Quests
  'hello-quests.quests': captured(/^p\((.*)\) >\(0\)\n$/),

  // QuakeScript
  'hello-quakescript.quakescript': captured(/^echo "(.*)"\n$/),

  // QLTYE
  'hello-qltye.qltye': captured(/^输出 『(.*)』\n$/),

  // Qiunx
  'hello-qiunx.qiunx': source => {
    const stack = [], pop = popFrom(stack);
    return sequence(/(?::(\d+)|pop) ?/, ([, number]) => {
      if (!number) return String.fromCharCode(pop());
      stack.push(+number);
      return '';
    })(source);
  },

  // "quote
  'hello-quote.quote': source => {
    // q escapes the character after it: a bare e would be the stored string.
    const text = mustMatch(source, /^"((?:q.|[^"eq])*)"\n$/)[1];
    return text.replace(/q(.)/g, '$1');
  },
};
