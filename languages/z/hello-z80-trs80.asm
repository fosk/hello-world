; TRS-80 Model I, Z80
        org     7000h
DSPCHR: equ     33h             ; ROM: print the character in A

        ld      hl, msg
loop:   ld      a, (hl)
        and     a
        ret     z
        call    DSPCHR
        inc     hl
        jr      loop

msg:    defb    "Hello, world!", 13, 0
