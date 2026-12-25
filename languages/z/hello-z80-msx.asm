; MSX, Z80
        org     0C000h
CHPUT:  equ     0A2h            ; BIOS: print the character in A

        ld      hl, msg
loop:   ld      a, (hl)
        and     a
        ret     z
        call    CHPUT
        inc     hl
        jr      loop

msg:    defb    "Hello, world!", 13, 10, 0
