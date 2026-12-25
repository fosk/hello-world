// Commodore 64, Kick Assembler
BasicUpstart2(start)

start:
    lda #$0e            // lower case letters
    jsr $ffd2
    ldx #0
loop:
    lda msg,x
    beq done
    jsr $ffd2           // CHROUT
    inx
    bne loop
done:
    rts

.encoding "petscii_mixed"
msg:
    .text "Hello, world!"
    .byte 13, 0
