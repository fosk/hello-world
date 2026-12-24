; Linux x86-64, flat assembler
format ELF64 executable 3
entry start

segment readable executable
start:
        mov     eax, 1          ; sys_write
        mov     edi, 1
        lea     rsi, [msg]
        mov     edx, len
        syscall
        mov     eax, 60         ; sys_exit
        xor     edi, edi
        syscall

segment readable
msg     db      'Hello, world!', 10
len     = $ - msg
