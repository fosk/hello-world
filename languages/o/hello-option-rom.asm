; PC option ROM: the BIOS calls it at offset 3 during start-up (NASM)
        org 0
        db 0x55, 0xAA, 1        ; signature, size in 512-byte blocks
        push cs
        pop ds
        mov si, msg
next:   lodsb
        test al, al
        jz done
        mov ah, 0x0E            ; teletype output
        mov bx, 7
        int 0x10
        jmp next
done:   retf
msg:    db "Hello, world!", 13, 10, 0
        times 512-($-$$) db 0   ; the last byte must make the sum zero
