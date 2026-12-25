; BBC Micro, ca65; uses the MOS routine OSASCI
OSASCI  = $FFE3

        ldx     #0
loop:   lda     msg,x
        beq     done
        jsr     OSASCI
        inx
        bne     loop
done:   rts

msg:    .byte   "Hello, world!", 13, 0
