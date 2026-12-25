'use strict';
// How to read the text of the programs that have no interpreter here and do not hold it as it is.
const { mustMatch, literals, codeList, collect } = require('./helpers.js');

// The text is a list of character codes, that is the first group of the pattern.
const codes = pattern => source => codeList(mustMatch(source, pattern)[1].trim().split(/[\s,-]+/).join());

// The text is divided into strings, or into one code for each instruction.
const strings = collect(/"([^"]*)"/g, m => m[1]);
const separateCodes = pattern => collect(pattern, m => String.fromCharCode(+m[1]));

// In PETSCII $41 to $5A are the lowercase letters and $C1 to $DA the uppercase ones.
const petscii = source => {
  const bytes = mustMatch(source, /^msg: +\.byte (.*),0$/m)[1].split(',').map(x => Number(x.replace('$', '0x')));
  return bytes.map(byte => {
    if (byte === 13) return '\n';
    if (byte >= 0x41 && byte <= 0x5A) return String.fromCharCode(byte + 0x20);
    return String.fromCharCode(byte >= 0xC1 && byte <= 0xDA ? byte - 0x80 : byte);
  }).join('');
};

const TEXTS = {
  'hello-plankalkul.pk': collect(/'(.)'/g, m => m[1]),
  'hello-retro.retro': source => mustMatch(source, /^'(\S+) s:put nl\n$/)[1].replaceAll('_', ' '),
  'hello-2kwlang.2kwlang': strings,
  'hello-addsubjump.addsubjump': codes(/^\.data H: ([\d ]+) E:E/m),
  'hello-aendzirae.aendzirae': codes(/^x\{([\d,]+)\}/m),
  'hello-aetherc.aetherc': strings,
  'hello-asm-6502.a65': petscii,
  'hello-asm-6502-vic20.s': petscii,
  'hello-autohotkey-v1.ahk': source => mustMatch(source, /^FileAppend, (.*)`n, \*$/m)[1].replace('`,', ','),
  'hello-bitbitjump.bitbitjump': codes(/H:([\d\s]+) -1$/m),
  'hello-boxer-macro.bm': source => mustMatch(source, /^(.*)<enter>$/m)[1].replace('<sp>', ' '),
  'hello-cionom.cio': separateCodes(/^ +copy\*\[\+\]=c 0 \d+ (\d+)$/gm),
  'hello-dunka.dunka': codes(/^D ([\d-]+)$/m),
  'hello-goto-machine.gotomachine': separateCodes(/^x \(M,\d+\) (\d+) \(R,\1\)/gm),
  // commas are escaped
  'hello-icalendar.ics': source => mustMatch(source, /^SUMMARY:(.*)$/m)[1].replace('\\,', ','),
  'hello-vcard.vcf': source => mustMatch(source, /^NOTE:(.*)$/m)[1].replace('\\,', ','),
  'hello-ijvm.jas': collect(/BIPUSH 0x([\dA-F]+)/g, m => String.fromCharCode(parseInt(m[1], 16))),
  'hello-klaus.klaus': source => literals(/O'(.)';/)(mustMatch(source, /^HelloWorld:LOh,2;(.*)\?\?/)[1]),
  // a character is printed as many times as the printers after it
  'hello-numero-28.numero28': collect(/\u2044(.)\u2044(\u2399+)/gu, m => m[1].repeat(m[2].length)),
  'hello-partitioned.partitioned': codes(/^([\d, ]+)$/m),
  // commas are escaped, and the space before them is not shown
  'hello-pure-data.pd': source => mustMatch(source, /^#X text \d+ \d+ (.*);$/m)[1].replace(' \\,', ','),
  'hello-th.th': strings,
};

// Programs that also declare the length of the text: 13 characters, or 14 with a line feed or a
// zero at the end.
const LENGTHS = {
  'hello-gas-arm64.s': [/mov +x2, #(\d+)/, 14],
  'hello-gas-riscv64.s': [/li +a2, (\d+)/, 14],
  'hello-llvm-ir.ll': [/\[(\d+) x i8\]/, 14],
  'hello-ptsl.ptsl': [/_LEN (\d+)$/m, 13],
  'hello-quiner.quiner': [/^(\d+)>.*!\1\.$/, 13],
  'hello-scrip7.scrip7': [/^Q=(\d+)"/, 14],
  'hello-smisc.sm': [/^output (\d+) 2$/m, 13],
  'hello-theoretica.theoretica': [/:(\d+)@$/, 13],
  'hello-vyper.vy': [/String\[(\d+)\]/, 13],
  'hello-webassembly.wat': [/i32\.const 4\) \(i32\.const (\d+)\)/, 14],
};

module.exports = { TEXTS, LENGTHS };
