; Commander X16, ca65: cl65 -t cx16 -C cx16-asm.cfg -u __EXEHDR__
        .setcpu "65C02"
        .segment "CODE"
CHROUT = $ffd2
        lda #$0f                ; ISO mode, so the letters are plain ASCII
        jsr CHROUT
        ldx #0
loop:   lda msg,x
        beq done
        jsr CHROUT
        inx
        bra loop
done:   rts
msg:    .byte "Hello, world!", 13, 0
