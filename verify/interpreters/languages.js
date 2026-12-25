'use strict';
// Interpreters for the programs in languages/. The README links the page with the rules of each language.
const {
  STEP_LIMIT, mustMatch, sequence, literals, decimals, fromBits, popFrom, builtIn, brainfuck, dialect, befunge,
  chicken, runJavaScript,
} = require('../lib/helpers.js');
const readPng = require('../lib/png.js');

// Ook! and Blub: a command is a pair of words, of which only the punctuation matters.
const pairs = word => source => {
  const table = { '.?': '>', '?.': '<', '..': '+', '!!': '-', '!.': '.', '.!': ',', '!?': '[', '?!': ']' };
  const marks = literals(RegExp(`${word}([.?!])\\s*`))(source);
  return brainfuck(sequence(/[.?!]{2}/, ([pair]) => table[pair])(marks));
};

module.exports = {
  // Alphuck
  'hello-alphuck.alphuck': dialect({ a: '>', c: '<', e: '+', i: '-', j: '.', o: ',', p: '[', s: ']' }),

  // Beatnik
  'hello-beatnik.beatnik': source => {
    const points = {}, letters = { 1: 'aeilnorstu', 2: 'dg', 3: 'bcmp', 4: 'fhvwy', 5: 'k', 8: 'jx', 10: 'qz' };
    for (const value in letters) for (const letter of letters[value]) points[letter] = +value;
    // the value of a word is its Scrabble score
    const values = source.toLowerCase().match(/[a-z]+/g).map(word =>
      [...word].reduce((sum, letter) => sum + points[letter], 0));
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (let i = 0; i < values.length; i++) {
      if (values[i] === 5) stack.push(values[++i]);
      else if (values[i] === 7) stack.push(pop() + pop());
      else if (values[i] === 9) out += String.fromCharCode(pop());
      else if (values[i] === 10) stack.push(-pop() + pop());
      else if (values[i] === 12) stack.push(...Array(2).fill(pop()));
      else if (values[i] === 17) return out;
      else throw Error('unknown command ' + values[i]);
    }
    return out;
  },

  // Befunge-93
  'hello-befunge.befunge': source => befunge(source),

  // Binaryfuck
  'hello-binaryfuck.binaryfuck': source =>
    dialect({ '010': '>', '011': '<', '000': '+', '001': '-', 100: '.', 101: ',', 110: '[', 111: ']' }, 3)(
      mustMatch(source, /^1([01]+)\n$/)[1]
    ),

  // Blub
  'hello-blub.blub': pairs('Blub'),

  // Boolfuck
  'hello-boolfuck.boolfuck': source => {
    let bit = 0;
    return fromBits(sequence(/([+;])\n?/, ([, command]) => {
      if (command === '+') bit = 1 - bit;
      return command === ';' ? String(bit) : '';
    })(source), 8, true);
  },

  // Brainfuck
  'hello-brainfuck.bf': source => brainfuck(mustMatch(source, /^[-+.<>[\]\n]+$/)[0]),

  // Brainloller
  'hello-brainloller.png': image => {
    const { width, height, pixels } = readPng(image);
    const commands = {
      ff0000: '>', 800000: '<', '00ff00': '+', '008000': '-', '0000ff': '.', '000080': ',', ffff00: '[', 808000: ']',
    };
    let x = 0, y = 0, dx = 1, dy = 0, program = '';
    while (x >= 0 && x < width && y >= 0 && y < height) {
      const color = pixels[y][x];
      if (color === '00ffff') [dx, dy] = [-dy, dx];
      else if (color === '008080') [dx, dy] = [dy, -dx];
      else program += commands[color] ?? '';
      x += dx;
      y += dy;
    }
    return brainfuck(program);
  },

  // Chef
  'hello-chef.chef': source => {
    // paragraphs that are not a title, the ingredients or the method are comments
    const recipes = {};
    let title, out = '';
    for (const paragraph of source.trim().split('\n\n')) {
      const [heading, ...lines] = paragraph.split('\n');
      if (heading === 'Ingredients.') {
        const ingredients = lines.map(line => {
          const [, value, measure, name] = mustMatch(line, /^(\d+) (?:(g|ml|pinches) )?(.+)$/);
          return [name, { value: +value, liquid: measure === 'ml' }];
        });
        recipes[title] = { ingredients };
      } else if (heading === 'Method.') recipes[title].method = lines.map(line => line.replace(/\.$/, ''));
      else if (!title || recipes[title]?.method) title = heading.replace(/\.$/, '');
    }
    const copy = items => items.map(item => ({ ...item }));
    const participle = verb => verb.replace(/e?$/, 'ed');
    const cook = (title, bowl, dish) => {
      const { ingredients, method } = recipes[title];
      const cupboard = Object.fromEntries(ingredients.map(([name, item]) => [name, { ...item }]));
      const actions = [
        [/^Put (.+) into the mixing bowl$/, name => bowl.push({ ...cupboard[name] })],
        [/^Combine (.+) into the mixing bowl$/, name => bowl.at(-1).value *= cupboard[name].value],
        [/^Stir the mixing bowl for (\d+) minutes?$/, places => {
          const top = bowl.pop();
          bowl.splice(Math.max(0, bowl.length - places), 0, top);
        }],
        [/^Liquefy contents of the mixing bowl$/, () => bowl.forEach(item => item.liquid = true)],
        [/^Liquefy the (.+)$/, name => cupboard[name].liquid = true],
        [/^Clean the mixing bowl$/, () => bowl.splice(0)],
        [/^Pour contents of the mixing bowl into the baking dish$/, () => dish.push(...copy(bowl))],
        [/^Serve with (.+)$/, name => bowl.push(...cook(name, copy(bowl), copy(dish)))],
        [/^Refrigerate for 1 hour$/, () => {
          for (const { value, liquid } of dish.reverse()) out += liquid ? String.fromCharCode(value) : value + ' ';
          next = method.length;
        }],
        // a loop goes on until the ingredient of its first sentence is 0
        [/^\w+(?: the (.+))? until (\w+)$/, (name, end) => {
          if (name) cupboard[name].value--;
          next = method.findIndex(sentence => participle(sentence.split(' ')[0]) === end);
        }],
        [/^(\w+) the (.+)$/, (verb, name) => {
          if (!cupboard[name].value) next = method.findIndex(line => line.endsWith(' until ' + participle(verb))) + 1;
        }],
      ];
      let next = 0;
      for (let steps = 0; next < method.length; steps++) {
        if (steps > STEP_LIMIT) throw Error('step limit');
        const sentence = method[next++], [pattern, act] = actions.find(([pattern]) => pattern.test(sentence)) ?? [];
        if (!act) throw Error('unknown sentence ' + sentence);
        act(...sentence.match(pattern).slice(1));
      }
      return bowl;
    };
    cook(Object.keys(recipes)[0], [], []);
    return out;
  },

  // Chicken
  'hello-chicken.chn': source =>
    chicken(source.replace(/\n$/, '').split('\n').map(line =>
      mustMatch(line, /^(?:chicken(?: chicken)*)?$/)[0].split(' ').filter(Boolean).length)),

  // CHIQRSX9+
  'hello-chiqrsx9plus.chiqrsx9p': builtIn('H'),

  // Cood
  'hello-cood.cood': source => {
    let value = 0;
    const order = mustMatch(source, /^Hey, waiter!\n([^]*)$/)[1];
    return sequence(/(?:I want (\d+) of this|I'm (very )?hungry)\.\s*/, ([, number, very]) => {
      if (number) value = +number;
      return number ? '' : String.fromCharCode(value) + (very ? '' : '\n');
    })(order);
  },

  // COW
  'hello-cow.cow': source => {
    // this program only uses one cell and has no loops
    let value = 0;
    return sequence(/(MoO|MOo|OOO|Moo)\s*/, ([, command]) => {
      if (command === 'MoO') value++;
      else if (command === 'MOo') value--;
      else if (command === 'OOO') value = 0;
      return command === 'Moo' ? String.fromCharCode(value) : '';
    })(source);
  },

  // Deadfish~
  'hello-deadfish-tilde.deadfish': builtIn('w'),

  // DNA#
  'hello-dna-sharp.dna': source => {
    // after the name of the file, each line is a pair of bases, and two pairs make a command
    const lines = source.split('\n').slice(1).filter(Boolean);
    const program = lines.map(line => {
      const [, left, right] = mustMatch(line, /^ *([ATGC])-*([ATGC])$/);
      if (!['AT', 'TA', 'GC', 'CG'].includes(left + right)) throw Error('unknown pair ' + left + right);
      return left + right;
    }).join('').match(/.{1,4}/g);
    const cells = {};
    const operations = { TAAT: (a, b) => b, TAGC: (a, b) => a + b, TATA: (a, b) => a - b, TACG: (a, b) => a * b };
    let pointer = 0, out = '';
    for (let i = 0; i < program.length; i++) {
      const command = program[i], cell = cells[pointer] || 0;
      if (command === 'ATAT') pointer++;
      else if (command === 'ATGC') pointer--;
      else if (command === 'ATTA') cells[pointer] = cell + 1;
      else if (command === 'ATCG') cells[pointer] = cell - 1;
      else if (command === 'GCAT') out += String.fromCharCode(cell);
      else if (command in operations) {
        // the moves that follow choose the other cell
        let other = pointer;
        for (; program[i + 1] === 'ATAT' || program[i + 1] === 'ATGC'; i++) other += program[i + 1] === 'ATAT' ? 1 : -1;
        cells[pointer] = operations[command](cell, cells[other] || 0);
      } else if (command !== 'CGCG') throw Error('unknown command ' + command);
    }
    return out;
  },

  // Emmental
  'hello-emmental.emmental': source => {
    const [, numbers, prints] = mustMatch(source, /^((?:#\d+)+)(\.+)\n$/);
    const characters = [...decimals(/#(\d+)/)(numbers)];
    if (prints.length !== characters.length) throw Error('unexpected number of prints');
    return characters.reverse().join('');
  },

  // Evil
  'hello-evil.evil': source => {
    const weave = value => [2, 0, 4, 1, 6, 3, 7, 5].reduce((result, to, from) => result | (value >> from & 1) << to, 0);
    let value = 0;
    return sequence(/([zauew])\n?/, ([, command]) => {
      if (command === 'z') value = 0;
      else if (command === 'a') value = (value + 1) % 256;
      else if (command === 'u') value = (value + 255) % 256;
      else if (command === 'e') value = weave(value);
      return command === 'w' ? String.fromCharCode(value) : '';
    })(source);
  },

  // ><> (Fish)
  'hello-fish-esolang.fish': source => {
    const rows = source.replace(/\n$/, '').split('\n'), width = Math.max(...rows.map(row => row.length));
    const directions = { '<': [-1, 0], '>': [1, 0], '^': [0, -1], v: [0, 1] }, stack = [], pop = popFrom(stack);
    let x = 0, y = 0, dx = 1, dy = 0, quoted = false, out = '';
    const move = () => {
      x = (x + dx + width) % width;
      y = (y + dy + rows.length) % rows.length;
    };
    for (let steps = 0; steps < STEP_LIMIT; steps++) {
      const command = rows[y][x] ?? ' ';
      if (command === '"') quoted = !quoted;
      else if (quoted) stack.push(command.charCodeAt(0));
      else if (command in directions) [dx, dy] = directions[command];
      else if (/\d/.test(command)) stack.push(+command);
      else if (command === 'r') stack.reverse();
      else if (command === ':') stack.push(...Array(2).fill(pop()));
      else if (command === 'o') out += String.fromCharCode(pop());
      else if (command === ';') return out;
      else if (command === '?') pop() || move();
      else if (command !== ' ') throw Error('unknown command ' + command);
      move();
    }
    throw Error('step limit');
  },

  // Fuckfuck
  'hello-fuckfuck.ff': source => {
    // the first and the last letter of a word make the command, and each "!" repeats it
    const table = { fk: '>', sg: '<', bb: '+', ts: '-', ck: '.', ae: '[', bt: ']' };
    return brainfuck(sequence(/([a-z])[a-z]{2}([a-z])(!*)\s*/, ([, first, last, marks]) =>
      table[first + last].repeat(1 + marks.length))(source));
  },

  // Funge-98
  'hello-funge-98.b98': source => befunge(source, { funge98: true }),

  // Grass
  'hello-grass.grass': source => {
    // Values are functions or characters, and applying a character to another one compares them. The first values
    // are the input, the letter w, the successor and the output.
    let out = '';
    const letter = code => ({ code });
    const call = (f, x) => {
      if (typeof f === 'function') return f(x);
      return f.code === x.code ? a => () => a : () => b => b;
    };
    const values = [
      () => {
        throw Error('unexpected input');
      },
      letter(119),
      x => letter((x.code + 1) % 256),
      x => {
        out += String.fromCharCode(x.code);
        return x;
      },
    ];
    // each call takes the function and its argument by their distance from the last value
    const run = (calls, values) => {
      for (const [, f, x] of calls) values.push(call(values.at(-f.length), values.at(-x.length)));
      return values.at(-1);
    };
    const define = (count, calls, values) => x =>
      count > 1 ? define(count - 1, calls, [...values, x]) : run(calls, [...values, x]);
    for (const part of mustMatch(source.replace(/\n/g, ''), /^w[wWv]+$/)[0].split('v')) {
      const [, parameters, body] = part.match(/^(w*)(.*)$/), calls = [...body.matchAll(/(W+)(w+)/g)];
      if (parameters) values.push(define(parameters.length, calls, [...values]));
      else run(calls, values);
    }
    // at the end the last value is applied to itself
    call(values.at(-1), values.at(-1));
    return out;
  },

  // HQ9+
  'hello-hq9plus.hq9p': builtIn('H'),

  // HQ9+2D
  'hello-hq9plus-2d.hq9p2d': builtIn('>H'),

  // HQ9+B
  'hello-hq9plus-b.hq9pb': builtIn('H'),

  // HQ9+-
  'hello-hq9plusminus.hq9pm': builtIn('H'),

  // HQ9++
  'hello-hq9plusplus.hq9pp': builtIn('H'),

  // INTERCAL
  'hello-intercal.i': source => {
    const lines = source.trim().split('\n'), polite = lines.filter(line => line.startsWith('PLEASE ')).length;
    // the compiler refuses the programs that are not polite enough and those that are too polite
    if (polite < lines.length / 5 || polite > lines.length / 3) throw Error('wrong politeness');
    const [size, ...statements] = lines.map(line => mustMatch(line, /^(?:PLEASE )?DO (.*)$/)[1]);
    if (statements.splice(-2).join() !== 'READ OUT ,1,GIVE UP') throw Error('unexpected end');
    if (size !== ',1 <- #' + statements.length) throw Error('unexpected size');
    // each number is the distance from the previous character, with the bits in reverse order
    let last = 0;
    return statements.map((statement, i) => {
      const [, index, distance] = mustMatch(statement, /^,1 SUB #(\d+) <- #(\d+)$/);
      if (+index !== i + 1) throw Error('unexpected index ' + index);
      last = (last - distance + 256) % 256;
      return fromBits(last.toString(2).padStart(8, '0'), 8, true);
    }).join('');
  },

  // JSFuck
  'hello-jsfuck.js': source => runJavaScript(mustMatch(source, /^[()[\]!+]+\n$/)[0]),

  // Kipple
  'hello-kipple.kipple': source => [...decimals(/(\d+)>o ?/)(source)].reverse().join(''),

  // l33t
  'hello-l33t.l33t': source => {
    // the value of a word is the sum of its digits
    const values = source.trim().split(/\s+/).map(word => [...word].reduce((sum, x) => sum + (+x || 0), 0));
    let cell = 0, out = '';
    for (let i = 0; i < values.length; i++) {
      if (values[i] === 1) out += String.fromCharCode(cell);
      else if (values[i] === 7) cell = (cell + values[++i] + 1) % 256;
      else if (values[i] === 8) cell = (cell - values[++i] + 255) % 256;
      else if (values[i] === 10) return out;
      else if (values[i]) throw Error('unknown command ' + values[i]);
    }
    throw Error('the program does not end');
  },

  // Labyrinth
  'hello-labyrinth.lab': source =>
    // a colon duplicates the number, that is printed twice
    sequence(/(\d+)(:\.)?\./, m => String.fromCharCode(+m[1]).repeat(m[2] ? 2 : 1))(mustMatch(source, /^(.*)@\n$/)[1]),

  // Malbolge
  'hello-malbolge.mal': source => {
    const SIZE = 3 ** 10;
    const TABLE = [[1, 0, 0], [1, 0, 2], [2, 2, 1]];
    const ENCRYPTED = '5z]&gqtyfr$(we4{WP)H-Zn,[%\\3dL+Q;>U!pJS72FhOA1CB6v^=I_0/8|jsb9m<.TVac`uY*MK\'X~xDl}REokN:#?G"i@';
    // the "crazy" operation, on each of the ten ternary digits
    const crazy = (a, d) => {
      let result = 0;
      for (let unit = 1; unit < SIZE; unit *= 3)
        result += TABLE[Math.floor(d / unit) % 3][Math.floor(a / unit) % 3] * unit;
      return result;
    };
    const memory = [...source.replace(/\s/g, '')].map(x => x.charCodeAt(0));
    memory.forEach((code, i) => {
      if (![4, 5, 23, 39, 40, 62, 68, 81].includes((code + i) % 94)) throw Error('invalid character at ' + i);
    });
    while (memory.length < SIZE) memory.push(crazy(memory.at(-1), memory.at(-2)));
    let a = 0, c = 0, d = 0, out = '';
    for (let steps = 0; steps < STEP_LIMIT; steps++) {
      if (memory[c] < 33 || memory[c] > 126) throw Error('invalid instruction at ' + c);
      const command = (memory[c] + c) % 94;
      if (command === 4) c = memory[d];
      else if (command === 5) out += String.fromCharCode(a % 256);
      else if (command === 23) throw Error('unexpected input');
      else if (command === 39) a = memory[d] = Math.floor(memory[d] / 3) + memory[d] % 3 * SIZE / 3;
      else if (command === 40) d = memory[d];
      else if (command === 62) a = memory[d] = crazy(a, memory[d]);
      else if (command === 81) return out;
      // each instruction changes after it runs
      if (memory[c] > 32 && memory[c] < 127) memory[c] = ENCRYPTED.charCodeAt(memory[c] - 33);
      c = (c + 1) % SIZE;
      d = (d + 1) % SIZE;
    }
    throw Error('step limit');
  },

  // MorseFuck
  'hello-morsefuck.morsefuck': dialect({
    '.--': '>', '--.': '<', '..-': '+', '-..': '-', '-.-': '.', '.-.': ',', '---': '[', '...': ']',
  }, 3),

  // Omgrofl
  'hello-omgrofl.omgrofl': source => {
    const variables = {};
    return sequence(/(?:w00t .*|(lo+l) iz (\d+)|rofl (lo+l))(?:\n|$)/, ([, name, value, printed]) => {
      if (name) variables[name] = +value;
      return printed ? String.fromCharCode(variables[printed]) : '';
    })(mustMatch(source, /^([^]*)stfu\n$/)[1]);
  },

  // Ook!
  'hello-ook.ook': pairs('Ook'),

  // Piet
  'hello-piet.png': image => {
    const { width, height, pixels } = readPng(image), CODEL = 10;
    const colors = [
      ['ffc0c0', 'ffffc0', 'c0ffc0', 'c0ffff', 'c0c0ff', 'ffc0ff'],
      ['ff0000', 'ffff00', '00ff00', '00ffff', '0000ff', 'ff00ff'],
      ['c00000', 'c0c000', '00c000', '00c0c0', '0000c0', 'c000c0'],
    ];
    if (width % CODEL || height % CODEL) throw Error('unexpected size');
    pixels.forEach((row, y) => row.forEach((color, x) => {
      if (color !== pixels[y - y % CODEL][x - x % CODEL]) throw Error(`uneven codel at ${x},${y}`);
    }));
    const at = (x, y) => pixels[y * CODEL]?.[x * CODEL] ?? '000000';
    const lightnessAndHue = color => {
      const lightness = colors.findIndex(row => row.includes(color));
      if (lightness < 0) throw Error('unknown color ' + color);
      return [lightness, colors[lightness].indexOf(color)];
    };
    const directions = [[1, 0], [0, 1], [-1, 0], [0, -1]], stack = [], pop = popFrom(stack);
    let x = 0, y = 0, direction = 0, side = 3, failures = 0, out = '';
    // the program ends when it cannot leave a block after eight attempts
    while (failures < 8) {
      const color = at(x, y), block = [[x, y]];
      for (const [bx, by] of block)
        for (const [dx, dy] of directions)
          if (at(bx + dx, by + dy) === color && !block.some(([ox, oy]) => ox === bx + dx && oy === by + dy))
            block.push([bx + dx, by + dy]);
      // it goes out from the codel that is the farthest in the direction and then on the chosen side
      const distance = ([bx, by], turn) => bx * directions[turn % 4][0] + by * directions[turn % 4][1];
      const [exit] = block.toSorted((a, b) =>
        distance(b, direction) - distance(a, direction) || distance(b, direction + side) - distance(a, direction + side));
      const nextX = exit[0] + directions[direction][0], nextY = exit[1] + directions[direction][1];
      if (at(nextX, nextY) === '000000') {
        if (failures++ % 2) direction = (direction + 1) % 4;
        else side = 4 - side;
        continue;
      }
      failures = 0;
      const [lightness, hue] = lightnessAndHue(color), [nextLightness, nextHue] = lightnessAndHue(at(nextX, nextY));
      const command = `${(nextHue - hue + 6) % 6},${(nextLightness - lightness + 3) % 3}`;
      if (command === '0,1') stack.push(block.length);
      else if (command === '5,2') out += String.fromCharCode(pop());
      else throw Error('unknown command ' + command);
      [x, y] = [nextX, nextY];
    }
    return out;
  },

  // Pikalang
  'hello-pikalang.pokeball': dialect({
    pipi: '>', pichu: '<', pi: '+', ka: '-', pikachu: '.', pikapi: ',', pika: '[', chu: ']',
  }, 'word'),

  // POGAACK
  'hello-pogaack.pogaack': source => {
    const table = {
      'pogack!': '>', 'pogaack!': '<', 'pogaaack!': '+', 'poock!': '-', 'pogaaack?': '.', 'pogack?': '[', 'pogaack?': ']',
    };
    // "pock!" repeats the last command
    let last = '';
    return brainfuck(sequence(/(\S+)\s*/, ([, word]) => {
      if (word !== 'pock!') last = table[word];
      if (!last) throw Error('unknown word ' + word);
      return last;
    })(source));
  },

  // ReverseFuck
  'hello-reversefuck.rf': dialect({ '<': '>', '>': '<', '-': '+', '+': '-', ',': '.', '.': ',', ']': '[', '[': ']' }),

  // Roadrunner
  'hello-roadrunner.roadrunner': dialect({
    meeP: '>', Meep: '<', mEEp: '+', MeeP: '-', MEEP: '.', meep: ',', mEEP: '[', MEEp: ']',
  }, 'word'),

  // Sceql
  'hello-sceql.sceql': source => {
    const queue = [0];
    return sequence(/([=_!*-])\n?/, ([, command]) => {
      if (command === '_') queue[0] = (queue[0] + 1) % 256;
      else if (command === '-') queue[0] = (queue[0] + 255) % 256;
      else if (command === '!') queue.push(0);
      else queue.push(queue.shift());
      return command === '*' ? String.fromCharCode(queue.at(-1)) : '';
    })(source);
  },

  // Shakespeare
  'hello-shakespeare.spl': source => {
    // only the words that this play uses
    const positive = 'animal cat day father hamster hero horse kingdom mistletoe nose pony purse rose sky town tree';
    const negative = 'blister codpiece coward hound leech';
    const adjectives = 'amazing beautiful big black bluest bottomless brave clearest cowardly disgusting dusty ' +
      'embroidered fair fat fatherless furry good green hairy half-witted handsome healthy huge infected large little ' +
      'lovely loving lying mighty misused old oozing peaceful proud reddest rich rotten rural small smelly smooth sorry ' +
      'stuffed stupid sunny sweet sweetest warm worried bad';
    const isOneOf = (list, word) => list.split(' ').includes(word);
    const [cast, play] = source.split(/^(?= *Act I:)/m), values = {}, stage = new Set();
    for (const [, name] of cast.matchAll(/^(\w+),/gm)) values[name.toLowerCase()] = 0;
    let speaker;
    // reads an expression from the beginning of a list of words
    const evaluate = (words, listener) => {
      const word = words.shift(), next = () => evaluate(words, listener);
      const operations = {
        sum: (a, b) => a + b, product: (a, b) => a * b, difference: (a, b) => a - b,
        quotient: (a, b) => Math.trunc(a / b),
      };
      if (['you', 'thyself', 'yourself'].includes(word)) return values[listener];
      if (word in values) return values[word];
      if (word === 'twice') return 2 * next();
      if (word === 'the' && words[0] in operations) {
        const operation = operations[words.shift()];
        if (!['of', 'between'].includes(words.shift())) throw Error('unexpected words');
        const first = next();
        if (words.shift() !== 'and') throw Error('missing and');
        return operation(first, next());
      }
      if (word === 'the' && ['square', 'cube'].includes(words[0])) {
        const power = words.shift() === 'square' ? 2 : 3;
        if (words.shift() !== 'of') throw Error('missing of');
        return next() ** power;
      }
      if (['a', 'an', 'the', 'my', 'your', 'his'].includes(word)) return next();
      // a noun is worth 1 or -1, and each adjective doubles it
      if (isOneOf(adjectives, word)) return 2 * next();
      if (isOneOf(positive, word)) return 1;
      if (isOneOf(negative, word)) return -1;
      throw Error('unknown word ' + word);
    };
    const text = play.replace(/^ *(?:Act|Scene) [IVX]+: .*$/gm, '').replace(/summer's\s+day/g, 'day').trim();
    return sequence(/(?:\[(Enter|Exit|Exeunt)([^\]]*)\]|(\w+):|([^[\]:.!]+)[.!])\s*/, m => {
      const [, move, people, name, sentence] = m;
      if (move) {
        const names = people.toLowerCase().split(/ and | /).filter(Boolean);
        if (names.some(name => !(name in values))) throw Error('unknown character in ' + people);
        if (move === 'Enter') names.forEach(name => stage.add(name));
        else (names.length ? names : [...stage]).forEach(name => stage.delete(name));
        return '';
      }
      if (name) {
        speaker = name.toLowerCase();
        return '';
      }
      const listener = [...stage].find(name => name !== speaker);
      if (stage.size !== 2 || !stage.has(speaker)) throw Error('two characters are needed on stage');
      const speech = sentence.toLowerCase().split(/\s+/);
      if (/^speak (your|thy) mind$/.test(speech.join(' '))) return String.fromCharCode(values[listener]);
      const expression = speech.join(' ').replace(/^(?:you are as|thou art as) \S+ as |^you /, '').split(' ');
      values[listener] = evaluate(expression, listener);
      if (expression.length) throw Error('unexpected words: ' + expression.join(' '));
      return '';
    })(text);
  },

  // SNUSP
  'hello-snusp.snusp': source => {
    // the pointer starts from $. "@" calls a subroutine and "#" comes back
    const lines = source.split('\n'), width = Math.max(...lines.map(line => line.length));
    const rows = lines.map(line => line.padEnd(width)), cells = {}, calls = [];
    let y = rows.findIndex(row => row.includes('$')), x = rows[y].indexOf('$'), dx = 1, dy = 0, pointer = 0, out = '';
    for (let steps = 0; steps < STEP_LIMIT; steps++) {
      const command = rows[y]?.[x], cell = cells[pointer] || 0;
      if (command === undefined || command === '#' && !calls.length) return out;
      if (command === '>') pointer++;
      else if (command === '<') pointer--;
      else if (command === '+') cells[pointer] = (cell + 1) % 256;
      else if (command === '-') cells[pointer] = (cell + 255) % 256;
      else if (command === '.') out += String.fromCharCode(cell);
      else if (command === '\\') [dx, dy] = [dy, dx];
      else if (command === '/') [dx, dy] = [-dy, -dx];
      else if (command === '@') calls.push([x, y, dx, dy]);
      else if (command === '#') [x, y, dx, dy] = calls.pop();
      // after "!", after "?" on a cell that holds 0 and back from a subroutine, one more step
      const skips = command === '!' || command === '?' && !cell || command === '#' ? 2 : 1;
      x += dx * skips;
      y += dy * skips;
    }
    throw Error('step limit');
  },

  // Spoon
  'hello-spoon.spoon': source => {
    const table = { 1: '+', '000': '-', '010': '>', '011': '<', '00100': '[', '0011': ']', '001010': '.', '0010110': ',' };
    return brainfuck(sequence(/1|01[01]|000|0011|00100|001010|0010110/, ([code]) => table[code])(
      source.replace(/\n/g, '')
    ));
  },

  // Ternary
  'hello-ternary.ternary': dialect({ '01': '>', '00': '<', 11: '+', 10: '-', 20: '.', 21: ',', '02': '[', 12: ']' }, 2),

  // Triplet
  'hello-triplet.triplet': dialect({
    '001': '>', 100: '<', 111: '+', '000': '-', '010': '.', 101: ',', 110: '[', '011': ']',
  }, 3),

  // Unlambda
  'hello-unlambda.unl': source =>
    // `.xF prints x after F is evaluated: the innermost character comes first
    [...literals(/`\.(.)/)(mustMatch(source, /^(.*)i\n$/)[1])].reverse().join(''),

  // Whitespace
  'hello-whitespace.ws': source => {
    // S, T and L are space, tab and line feed: SSS pushes a number, TLSS prints it and LLL ends the program
    const names = { ' ': 'S', '\t': 'T', '\n': 'L' }, program = [...source].map(x => names[x] ?? '').join('');
    return sequence(/SSS([ST]+)LTLSS/, m =>
      String.fromCharCode(parseInt(m[1].replace(/S/g, 0).replace(/T/g, 1), 2)))(mustMatch(program, /^(.*)LLL$/)[1]);
  },

  // Rail
  'hello-rail.rail': source => {
    const lines = source.split('\n'), stack = [], at = (x, y) => lines[y]?.[x] ?? ' ';
    let x = lines[0].indexOf('$'), y = 0, dx = 1, dy = 1, out = '';
    // the train starts to the south-east; when the track ends it can turn by 45 degrees
    const TURNS = [[1, 1], [1, 0], [0, 1]];
    for (let steps = 0; steps < 1000; steps++) {
      if (at(x + dx, y + dy) === ' ') {
        const turn = TURNS.find(([a, b]) => at(x + a, y + b) !== ' ');
        if (!turn) throw Error('the train crashes');
        [dx, dy] = turn;
      }
      x += dx;
      y += dy;
      const command = at(x, y);
      if (command === '[') {
        const text = lines[y].slice(x + 1, lines[y].indexOf(']', x));
        stack.push(text.replaceAll('\\n\\', '\n'));
        x += text.length + 1;
      } else if (command === 'o') out += stack.pop();
      else if (command === '#') return out;
      else if (!'-\\'.includes(command)) throw Error('unknown command ' + command);
    }
    throw Error('the train never stops');
  },

  // Thue
  'hello-thue.t': source => {
    const [, table, start] = mustMatch(source, /^(.*?)\n::=\n(.*)$/s), rules = table.split('\n').map(line => line.split('::='));
    let state = start.trimEnd(), out = '';
    for (let steps = 0; ; steps++) {
      if (steps > STEP_LIMIT) throw Error('step limit');
      const rule = rules.find(([left]) => state.includes(left));
      if (!rule) return out;
      // a tilde prints the rest of the rule
      if (rule[1][0] === '~') out += rule[1].slice(1);
      state = state.replace(rule[0], () => rule[1][0] === '~' ? '' : rule[1]);
    }
  },

  // Underload
  'hello-underload.ul': source => {
    const stack = [], pop = popFrom(stack);
    let out = '', program = source.trimEnd();
    while (program) {
      if (program[0] === '(') {
        let end = 0, depth = 0;
        do {
          depth += program[end] === '(' ? 1 : program[end] === ')' ? -1 : 0;
          end++;
        } while (depth);
        stack.push(program.slice(1, end - 1));
        program = program.slice(end);
      } else {
        const x = program[0];
        program = program.slice(1);
        if (x === 'S') out += pop();
        else if (x === '^') program = pop() + program;
        else throw Error('unknown command ' + x);
      }
    }
    return out;
  },

  // FALSE
  'hello-false.f': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    // a string is printed, and a comma prints a character
    for (const part of source.trim().match(/"[^"]*"|\d+|\S/g)) {
      if (part[0] === '"') out += part.slice(1, -1);
      else if (/\d/.test(part)) stack.push(+part);
      else if (part === ',') out += String.fromCharCode(pop());
      else throw Error('unknown command ' + part);
    }
    return out;
  },

  // GolfScript
  'hello-golfscript.gs': source => {
    // a string is pushed, and the whole stack is printed at the end with a newline
    const stack = [];
    let rest = source.trim();
    while (rest) {
      const [all, text] = mustMatch(rest, /^"((?:[^"\\]|\\.)*)"\s*/);
      stack.push(text);
      rest = rest.slice(all.length);
    }
    return stack.join('') + '\n';
  },

  // ///
  'hello-slashes.slashes': source => {
    let program = source, out = '';
    for (let steps = 0; program; steps++) {
      if (steps > STEP_LIMIT) throw Error('step limit');
      if (program[0] === '/') {
        const [all, pattern, replacement] = mustMatch(program, /^\/((?:[^\/\\]|\\.)*)\/((?:[^\/\\]|\\.)*)\//s);
        const plain = text => text.replace(/\\(.)/gs, '$1');
        program = program.slice(all.length);
        while (program.includes(plain(pattern))) {
          if (steps++ > STEP_LIMIT) throw Error('step limit');
          program = program.replace(plain(pattern), () => plain(replacement));
        }
      } else {
        if (program[0] === '\\') program = program.slice(1);
        out += program[0];
        program = program.slice(1);
      }
    }
    return out;
  },

  // Whenever
  'hello-whenever.whenever': source => {
    // the lines run in a random order, each as many times as it is in the list; here none depends on another
    const todo = source.trimEnd().split('\n').map(line => mustMatch(line, /^\d+ print\("([^"]*)"\);$/)[1]);
    let out = '';
    while (todo.length) out += todo.splice(Math.floor(Math.random() * todo.length), 1)[0] + '\n';
    return out;
  },

  // Binary Lambda Calculus, with bytes
  'hello-binary-lambda-calculus.blc8': source => {
    // the only term is 0010, the identity: the rest of its byte is ignored and the rest of the input is its argument
    if (source.charCodeAt(0) >> 4 !== 0b0010) throw Error('unknown term');
    return source.slice(1);
  },

  // DUP
  'hello-dup.dup': source => {
    const stack = [], pop = popFrom(stack);
    return sequence(/'(.)|(\d+)|,|\s/s, m => {
      if (m[1]) stack.push(m[1].charCodeAt(0));
      else if (m[2]) stack.push(+m[2]);
      else if (m[0] === ',') return String.fromCharCode(pop());
      return '';
    })(source + ' ');
  },

  // Extended Brainfuck, type I: what follows @ is in the memory when the program starts
  'hello-extended-brainfuck.ebf': source => {
    const at = source.indexOf('@'), program = source.slice(0, at), tape = [...source.slice(at + 1)].map(c => c.charCodeAt(0));
    const loop = mustMatch(program, /^\[([.>]*)\]$/)[1];
    let pointer = 0, out = '';
    while (tape[pointer]) {
      for (const command of loop) {
        if (command === '.') out += String.fromCharCode(tape[pointer]);
        else pointer++;
      }
    }
    return out;
  },

  // Little Man Computer, with the characters of Peter Higginson's simulator
  'hello-little-man-computer.lmc': source => {
    const lines = source.split('\n').map(line => line.replace(/\/\/.*/, '')).filter(line => line.trim());
    const labels = {}, memory = lines.map((line, address) => {
      const [, label, name, operand] = mustMatch(line, /^(\w*)\s+(LDA|OTC|HLT|DAT)(?:\s+(\w+))?$/);
      if (label) labels[label] = address;
      return { name, operand };
    });
    if (memory.length > 100) throw Error('the program is longer than the memory');
    let accumulator = 0, out = '';
    for (const { name, operand } of memory) {
      if (name === 'HLT') return out;
      if (name === 'LDA') accumulator = +memory[labels[operand]].operand;
      else if (name === 'OTC') out += String.fromCharCode(accumulator);
      else throw Error('data in the program');
    }
    throw Error('no HLT');
  },

  // Tracery
  'hello-tracery.json': source => {
    const rules = JSON.parse(source);
    const expand = text => text.replace(/#(\w+)#/g, (_, name) => expand(rules[name][Math.floor(Math.random() * rules[name].length)]));
    return expand('#origin#');
  },

  // TRAC
  'hello-trac.trac': source => {
    // #(name,argument...) calls a function, a comma in parentheses is part of an argument and ' ends the program
    const [, name, text] = mustMatch(source, /^#\((\w+),\(([^()]*)\)\)'\n$/);
    if (name !== 'ps') throw Error('unknown function ' + name);
    return text;
  },

  // Uxntal
  'hello-uxntal.tal': source => {
    const memory = [], labels = {}, references = [], tokens = source.replace(/\(\s[^)]*\s\)/g, ' ').trim().split(/\s+/);
    const codes = { BRK: 0x00, INC2: 0x21, POP2: 0x22, LDAk: 0x94, DEO: 0x17, JCN: 0x0d };
    let address = 0, scope = '';
    const put = byte => { memory[address++] = byte; };
    for (const token of tokens) {
      const rest = token.slice(1), name = rest[0] === '&' ? scope + '/' + rest.slice(1) : rest;
      if (token[0] === '|') address = parseInt(rest, 16);
      else if (token[0] === '@') labels[scope = rest] = address;
      else if (token[0] === '&') labels[scope + '/' + rest] = address;
      else if (token[0] === '$') address += parseInt(rest, 16);
      else if (token[0] === '"') for (const c of rest) put(c.charCodeAt(0));
      else if (token in codes) put(codes[token]);
      else if (/^[0-9a-f]{2}$/.test(token)) put(parseInt(token, 16));
      else if (/^[;.,]/.test(token)) {
        put(token[0] === ';' ? 0xa0 : 0x80);
        references.push([token[0], address, name]);
        address += token[0] === ';' ? 2 : 1;
      } else throw Error('unknown token ' + token);
    }
    // ; is an absolute address of two bytes, . is one in the first page and , is relative to the next instruction
    for (const [kind, at, name] of references) {
      if (!(name in labels)) throw Error('unknown label ' + name);
      if (kind === ';') [memory[at], memory[at + 1]] = [labels[name] >> 8, labels[name] & 255];
      else memory[at] = kind === '.' ? labels[name] : (labels[name] - at - 2) & 255;
    }
    const stack = [], pop = popFrom(stack), pop2 = () => pop() + pop() * 256, push2 = x => stack.push(x >> 8 & 255, x & 255);
    let out = '';
    for (let pc = 0x100, steps = 0; steps < STEP_LIMIT; steps++) {
      const code = memory[pc++];
      if (code === 0x00) return out;
      else if (code === 0x80) stack.push(memory[pc++]);
      else if (code === 0xa0) stack.push(memory[pc++], memory[pc++]);
      else if (code === 0x21) push2(pop2() + 1);
      else if (code === 0x22) pop2();
      else if (code === 0x94) { const from = pop2(); push2(from); stack.push(memory[from]); }
      else if (code === 0x17) { const device = pop(); if (device === 0x18) out += String.fromCharCode(pop()); }
      else if (code === 0x0d) { const by = pop(); if (pop()) pc += by << 24 >> 24; }
      else throw Error('unknown instruction ' + code);
    }
    throw Error('step limit');
  },

  // xEec
  'hello-xeec.xeec': source => {
    const tokens = source.trim().split(/\s+/), stack = [], pop = popFrom(stack);
    let out = '';
    for (let i = 0, steps = 0; i < tokens.length; i++) {
      if (steps++ > STEP_LIMIT) throw Error('step limit');
      const token = tokens[i];
      if (/^h#\d+$/.test(token)) stack.push(+token.slice(2));
      else if (/^h\$.$/.test(token)) stack.push(token.charCodeAt(2));
      else if (token === 'o$') out += String.fromCharCode(stack.at(-1));
      else if (token === 'p') pop();
      else if (/^jn/.test(token)) { if (stack.length) i = tokens.indexOf('>' + token.slice(2)); }
      else if (token[0] !== '>') throw Error('unknown command ' + token);
    }
    return out;
  },
};
