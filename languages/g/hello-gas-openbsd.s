# OpenBSD, x86-64: system calls must go through libc, so this calls puts
    .globl main
    .text
main:
    endbr64
    push %rbp
    lea msg(%rip), %rdi
    call puts@PLT
    xor %eax, %eax
    pop %rbp
    ret
    .section .rodata
msg:
    .asciz "Hello, world!"
