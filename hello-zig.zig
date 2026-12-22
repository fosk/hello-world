const std = @import("std");

pub fn main() void {
    // std.debug.print scrive su stderr, ma e' stabile tra le versioni di Zig
    std.debug.print("Hello, world!\n", .{});
}
