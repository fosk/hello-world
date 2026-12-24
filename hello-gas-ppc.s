# Linux on PowerPC 32, GNU as
        .globl  _start

        .text
_start:
        li      0, 4            # sys_write
        li      3, 1
        lis     4, msg@ha
        addi    4, 4, msg@l
        li      5, 14
        sc
        li      0, 1            # sys_exit
        li      3, 0
        sc

        .section .rodata
msg:    .ascii  "Hello, world!\n"
