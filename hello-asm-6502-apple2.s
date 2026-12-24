; Apple II, 6502
COUT    =       $FDED           ; Monitor: print the character in A
        .org    $0300

        ldx     #0
loop:   lda     msg,x
        beq     done
        ora     #$80            ; the Apple II wants the high bit set
        jsr     COUT
        inx
        bne     loop
done:   rts

msg:    .byte   "Hello, world!", $0D, 0
