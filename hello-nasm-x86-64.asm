; Linux x86-64, NASM
; nasm -f elf64 -o hello.o hello-nasm-x86-64.asm && ld -o hello hello.o && ./hello
        global  _start

        section .text
_start:
        mov     rax, 1          ; sys_write
        mov     rdi, 1          ; stdout
        mov     rsi, msg
        mov     rdx, len
        syscall
        mov     rax, 60         ; sys_exit
        xor     rdi, rdi
        syscall

        section .rodata
msg:    db      "Hello, world!", 10
len:    equ     $ - msg
