; Linux x86-64, YASM
        global  _start

        section .text
_start:
        mov     eax, 1          ; sys_write
        mov     edi, 1
        mov     rsi, msg
        mov     edx, len
        syscall
        mov     eax, 60         ; sys_exit
        xor     edi, edi
        syscall

        section .rodata
msg     db      "Hello, world!", 10
len     equ     $ - msg
