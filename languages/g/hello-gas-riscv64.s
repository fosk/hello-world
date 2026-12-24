# Linux RISC-V 64, GNU as
        .global _start

        .text
_start:
        li      a0, 1
        la      a1, msg
        li      a2, 14
        li      a7, 64          # sys_write
        ecall
        li      a0, 0
        li      a7, 93          # sys_exit
        ecall

        .section .rodata
msg:    .ascii  "Hello, world!\n"
