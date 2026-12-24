# Linux on RV32I, GNU as
        .globl  _start

        .text
_start:
        li      a7, 64          # sys_write
        li      a0, 1
        la      a1, msg
        li      a2, 14
        ecall
        li      a7, 93          # sys_exit
        li      a0, 0
        ecall

        .section .rodata
msg:    .ascii  "Hello, world!\n"
