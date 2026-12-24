; ZX Spectrum, Z80
        org     8000h

        ld      a, 2
        call    1601h           ; ROM: open channel 2, the screen
        ld      hl, msg
loop:   ld      a, (hl)
        and     a
        ret     z
        rst     10h             ; ROM: print the character in A
        inc     hl
        jr      loop

msg:    defb    "Hello, world!", 13, 0
