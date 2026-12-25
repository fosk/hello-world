// Linux on Hexagon, LLVM syntax
        .globl  _start

        .text
_start:
        r6 = #64                // sys_write
        r0 = #1
        r1 = ##msg
        r2 = #14
        trap0(#1)
        r6 = #93                // sys_exit
        r0 = #0
        trap0(#1)

        .section .rodata
msg:    .ascii  "Hello, world!\n"
