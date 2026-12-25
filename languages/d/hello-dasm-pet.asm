; Commodore PET, DASM
        processor 6502
        org $033a               ; the second cassette buffer: SYS 826

        lda #14                 ; lower case letters
        jsr $ffd2
        ldx #0
loop    lda msg,x
        beq done
        jsr $ffd2               ; CHROUT
        inx
        bne loop
done    rts

msg     dc.b $c8,"ELLO, WORLD!",13,0
; In PETSCII these codes show as Hello, world!
