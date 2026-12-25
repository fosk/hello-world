// Shaders have no text output: the characters go to a storage buffer
// Hello, world!
@group(0) @binding(0) var<storage, read_write> out: array<u32>;

@compute @workgroup_size(1)
fn main() {
    var text = array<u32, 13>(72, 101, 108, 108, 111, 44, 32, 119, 111, 114, 108, 100, 33);
    for (var i = 0u; i < 13u; i++) {
        out[i] = text[i];
    }
}
