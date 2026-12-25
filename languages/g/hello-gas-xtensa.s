# Linux on Xtensa, GNU as
        .globl  _start

        .text
        .literal_position
        .align  4
_start:
        movi    a2, 13          # sys_write
        movi    a6, 1
        movi    a3, msg
        movi    a4, 14
        syscall
        movi    a2, 118         # sys_exit
        movi    a6, 0
        syscall

        .align  4
msg:    .ascii  "Hello, world!\n"
