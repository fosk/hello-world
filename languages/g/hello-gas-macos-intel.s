# macOS on Intel, clang assembler with Intel syntax, calls puts
    .intel_syntax noprefix
    .globl _main
    .text
_main:
    push rbp
    lea rdi, [rip + msg]
    call _puts
    xor eax, eax
    pop rbp
    ret
    .cstring
msg:
    .asciz "Hello, world!"
