; OS/2 2.0 and later, 32-bit
        .386
        .model flat, syscall
        includelib os2386.lib
        extrn DosWrite:near, DosExit:near

        .stack 8192
        .data
msg     db "Hello, world!", 13, 10
written dd 0

        .code
start:  push offset flat:written
        push 15
        push offset flat:msg
        push 1
        call DosWrite
        add esp, 16
        push 0
        push 1
        call DosExit
        end start
