'use strict';
// Reads a PNG image of up to 8 bits per channel, not interlaced, and returns its pixels as colors such as "ff0000".
const { crc32, inflateSync } = require('node:zlib');

const CHANNELS = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 };

module.exports = file => {
  if (file.toString('hex', 0, 8) !== '89504e470d0a1a0a') throw Error('not a PNG image');
  const chunks = {};
  for (let i = 8; i < file.length;) {
    const length = file.readUInt32BE(i), end = i + 8 + length, type = file.toString('latin1', i + 4, i + 8);
    if (crc32(file.subarray(i + 4, end)) !== file.readUInt32BE(end)) throw Error('wrong checksum in ' + type);
    chunks[type] = Buffer.concat([chunks[type] ?? Buffer.alloc(0), file.subarray(i + 8, end)]);
    i = end + 4;
  }
  const { IHDR: header, IDAT: data, PLTE: palette } = chunks;
  const width = header.readUInt32BE(0), height = header.readUInt32BE(4), depth = header[8], type = header[9];
  if (depth > 8 || header[12]) throw Error('unsupported PNG image');

  const channels = CHANNELS[type], stride = Math.ceil(width * channels * depth / 8);
  const back = Math.max(1, channels * depth >> 3), filtered = inflateSync(data);
  if (filtered.length !== height * (stride + 1)) throw Error('unexpected size of the data');
  // each row begins with the filter that it uses, based on the bytes on the left and above
  const rows = [];
  for (let y = 0; y < height; y++) {
    const start = y * (stride + 1), row = Buffer.alloc(stride), above = rows[y - 1] ?? Buffer.alloc(stride);
    for (let i = 0; i < stride; i++) {
      const a = row[i - back] ?? 0, b = above[i], c = above[i - back] ?? 0, p = a + b - c;
      const nearest = [a, b, c].reduce((best, x) => Math.abs(p - x) < Math.abs(p - best) ? x : best);
      const guess = [0, a, b, a + b >> 1, nearest][filtered[start]];
      if (guess === undefined) throw Error('unknown filter ' + filtered[start]);
      row[i] = filtered[start + 1 + i] + guess;
    }
    rows.push(row);
  }

  const hex = values => values.map(value => value.toString(16).padStart(2, '0')).join('');
  const pixels = rows.map(row => Array.from({ length: width }, (_, x) => {
    const samples = Array.from({ length: channels }, (_, channel) => {
      const bit = (x * channels + channel) * depth;
      return row[bit >> 3] >> 8 - depth - bit % 8 & 2 ** depth - 1;
    });
    if (type === 3) return hex([...palette.subarray(samples[0] * 3, samples[0] * 3 + 3)]);
    if (type === 2 || type === 6) return hex(samples.slice(0, 3));
    return hex(Array(3).fill(Math.round(samples[0] * 255 / (2 ** depth - 1))));
  }));
  return { width, height, pixels };
};
