section .text
global _start

syscall:
        int     0x80
        ret

_start:
        push    dword len
        push    dword text
        push    dword 1
        mov     eax, 4
        call    syscall
        add     esp, 12

        push    dword 0
        mov     eax, 1
        call    syscall

section .data
text    db      "Hello, world!", 10
len     equ     $ - text
