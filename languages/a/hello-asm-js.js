// The module only handles numbers: it asks for each byte to be written
var text = "Hello, world!\n", out = "";
var heap = new ArrayBuffer(0x10000);
new Uint8Array(heap).set(Array.from(text, function (c) { return c.charCodeAt(0); }));

function Hello(stdlib, foreign, heap) {
  "use asm";
  var bytes = new stdlib.Uint8Array(heap);
  var put = foreign.put;
  function main() {
    var p = 0;
    while (bytes[p >> 0] | 0) {
      put(bytes[p >> 0] | 0);
      p = (p + 1) | 0;
    }
  }
  return main;
}

Hello({ Uint8Array: Uint8Array }, { put: function (c) { out += String.fromCharCode(c); } }, heap)();
console.log(out.slice(0, -1));
