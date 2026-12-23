const std = @import("std");

pub fn main() void {
    // std.debug.print writes to stderr, but it is stable across Zig versions
    std.debug.print("Hello, world!\n", .{});
}
