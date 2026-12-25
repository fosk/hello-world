# Linux, RISC-V with 16-bit compressed instructions, GNU assembler
    .option rvc
    .globl _start
    .text
_start:
    c.li a0, 1
    la a1, msg
    c.li a2, 14
    li a7, 64           # write
    ecall
    c.li a0, 0
    li a7, 93           # exit
    ecall
    .data
msg:
    .ascii "Hello, world!\n"
