; MS-DOS .COM, NASM
; nasm -f bin -o hello.com hello-nasm-dos.asm
        org     100h

        mov     ah, 9
        mov     dx, msg
        int     21h
        mov     ax, 4C00h
        int     21h

msg:    db      "Hello, world!", 13, 10, "$"
