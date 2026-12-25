; Commodore VIC-20, ca65; uses the KERNAL routine CHROUT
CHROUT  = $FFD2

        lda     #14             ; lowercase character set
        jsr     CHROUT
        ldx     #0
loop:   lda     msg,x
        beq     done
        jsr     CHROUT
        inx
        bne     loop
done:   rts

; In PETSCII lowercase letters are $41-$5A and uppercase letters are $C1-$DA
msg:    .byte   $C8,$45,$4C,$4C,$4F,$2C,$20,$57,$4F,$52,$4C,$44,$21,13,0
