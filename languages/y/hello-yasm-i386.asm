; Linux, 32-bit x86, YASM
        global _start
        section .text
_start: mov eax, 4              ; write
        mov ebx, 1
        mov ecx, msg
        mov edx, 14
        int 0x80
        mov eax, 1              ; exit
        xor ebx, ebx
        int 0x80
        section .data
msg:    db "Hello, world!", 10
