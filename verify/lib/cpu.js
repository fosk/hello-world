'use strict';
// Runs the machine code of the programs for old computers, after an assembler has translated them.
//
//   node cpu.js z80|6502 <file> [address]
//
// It only knows the instructions used by those programs and the few system calls that print, and stops at anything else.
const fs = require('node:fs');

const STEP_LIMIT = 1e5;
const [cpu, file, address = '0x100'] = process.argv.slice(2);
const memory = new Uint8Array(65536), START = +address;
memory.set(fs.readFileSync(file), START);

let out = '', pc = START;
const next = () => memory[pc++];
const nextWord = () => next() + next() * 256;
const signed = byte => byte < 128 ? byte : byte - 256;
const stop = (code, at) => { throw Error(`unknown instruction ${code.toString(16)} at ${at.toString(16)}`); };

// The address 0 is where a program ends: it is the one that the stack returns to, as in CP/M.
const stack = [0];

const zilog = () => {
  let a = 0, c = 0, de = 0, hl = 0, zero = false;
  // the calls to the system: CP/M at 5, the ROM of the ZX Spectrum at 1601h and 10h, and the routines of other computers
  // that print the character in A: MSX at A2h, Amstrad CPC at BB5Ah, TRS-80 at 33h
  const system = target => {
    if (target === 5 && c === 9) for (let i = de; memory[i] !== 36; i++) out += String.fromCharCode(memory[i]);
    else if (target === 0x10) out += a === 13 ? '\n' : String.fromCharCode(a);
    else if (target === 0xa2 || target === 0xbb5a) out += a === 13 ? '' : String.fromCharCode(a);
    else if (target === 0x33) out += a === 13 ? '\n' : String.fromCharCode(a);
    else if (target !== 0x1601 || a !== 2) throw Error('unknown call to ' + target.toString(16));
  };
  for (let steps = 0; pc !== 0; steps++) {
    if (steps > STEP_LIMIT) throw Error('step limit');
    const at = pc, code = next();
    if (code === 0x11) de = nextWord();
    else if (code === 0x21) hl = nextWord();
    else if (code === 0x0e) c = next();
    else if (code === 0x3e) a = next();
    else if (code === 0x7e) a = memory[hl];
    else if (code === 0x23) hl = (hl + 1) % 65536;
    else if (code === 0xa7) zero = a === 0;
    else if (code === 0xcd) system(nextWord());
    else if (code === 0xc9 || code === 0xc8 && zero) pc = stack.pop();
    else if (code === 0xc8) continue;
    else if (code === 0xd7) system(0x10);
    else if (code === 0x18) {
      const offset = signed(next());
      pc += offset;
    }
    else stop(code, at);
  }
};

const mos = () => {
  let a = 0, x = 0, zero = false;
  // the routines that print the character in A
  const system = target => {
    if (target === 0xffd2) { // Commodore 64 and VIC-20, with the lowercase character set
      if (a === 13) out += '\n';
      else if (a >= 0x41 && a <= 0x5a) out += String.fromCharCode(a + 32);
      else if (a >= 0xc1 && a <= 0xda) out += String.fromCharCode(a - 128);
      else if (a !== 14) out += String.fromCharCode(a);
    } else if (target === 0xfded) { // Apple II, where the high bit is set
      if (a < 128) throw Error('the high bit is not set');
      out += a === 0x8d ? '\n' : String.fromCharCode(a - 128);
    } else if (target === 0xffe3) out += a === 13 ? '\n' : String.fromCharCode(a); // BBC Micro
    else throw Error('unknown call to ' + target.toString(16));
  };
  const branch = condition => { const offset = signed(next()); if (condition) pc += offset; };
  for (let steps = 0; pc !== 0; steps++) {
    if (steps > STEP_LIMIT) throw Error('step limit');
    const at = pc, code = next();
    if (code === 0xa9) zero = !(a = next());
    else if (code === 0xa2) zero = !(x = next());
    else if (code === 0xbd) zero = !(a = memory[nextWord() + x]);
    else if (code === 0x09) zero = !(a |= next());
    else if (code === 0xe8) zero = !(x = (x + 1) % 256);
    else if (code === 0x20) system(nextWord());
    else if (code === 0xf0) branch(zero);
    else if (code === 0xd0) branch(!zero);
    else if (code === 0x60) pc = stack.pop();
    else stop(code, at);
  }
};

if (cpu === '6502') mos();
else zilog();
process.stdout.write(out);
