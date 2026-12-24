# Linux x86-64, GNU as with the Intel syntax
        .intel_syntax noprefix
        .globl  _start

        .text
_start:
        mov     eax, 1          # sys_write
        mov     edi, 1
        lea     rsi, [rip + msg]
        mov     edx, 14
        syscall
        mov     eax, 60         # sys_exit
        xor     edi, edi
        syscall

        .section .rodata
msg:    .ascii  "Hello, world!\n"
