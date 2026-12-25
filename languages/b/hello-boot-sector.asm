; Boot sector for the IBM PC, NASM: no operating system, only the BIOS
        bits    16
        org     7C00h

start:  xor     ax, ax
        mov     ds, ax
        mov     si, msg
        cld
next:   lodsb
        test    al, al
        jz      done
        mov     ah, 0Eh         ; BIOS: print the character in AL
        mov     bx, 7
        int     10h
        jmp     next
done:   hlt
        jmp     done

msg:    db      "Hello, world!", 13, 10, 0

        times   510 - ($ - $$) db 0
        dw      0AA55h
