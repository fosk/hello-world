; Linux x86 32-bit, NASM
        global  _start

        section .text
_start:
        mov     eax, 4          ; sys_write
        mov     ebx, 1
        mov     ecx, msg
        mov     edx, len
        int     0x80
        mov     eax, 1          ; sys_exit
        xor     ebx, ebx
        int     0x80

        section .rodata
msg     db      "Hello, world!", 10
len     equ     $ - msg
