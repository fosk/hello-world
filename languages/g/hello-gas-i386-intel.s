# Linux, 32-bit x86, GNU assembler with Intel syntax
    .intel_syntax noprefix
    .globl _start
    .text
_start:
    mov eax, 4          # write
    mov ebx, 1
    mov ecx, offset msg
    mov edx, 14
    int 0x80
    mov eax, 1          # exit
    xor ebx, ebx
    int 0x80
    .data
msg:
    .ascii "Hello, world!\n"
