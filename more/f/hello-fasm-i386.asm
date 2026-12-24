; Linux x86 32-bit, flat assembler
format ELF executable 3
entry start

segment readable executable
start:
        mov     eax, 4          ; sys_write
        mov     ebx, 1
        mov     ecx, msg
        mov     edx, len
        int     0x80
        mov     eax, 1          ; sys_exit
        xor     ebx, ebx
        int     0x80

segment readable
msg     db      'Hello, world!', 10
len     =       $ - msg
