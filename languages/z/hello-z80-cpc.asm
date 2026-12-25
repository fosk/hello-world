; Amstrad CPC, Z80
        org     4000h
TXTOUT: equ     0BB5Ah          ; firmware: print the character in A

        ld      hl, msg
loop:   ld      a, (hl)
        and     a
        ret     z
        call    TXTOUT
        inc     hl
        jr      loop

msg:    defb    "Hello, world!", 13, 10, 0
