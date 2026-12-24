; ca65, for the sim65 simulator
        .export _main
        .import _puts

        .rodata
msg:    .asciiz "Hello, world!"

        .code
_main:  lda     #<msg
        ldx     #>msg
        jsr     _puts
        lda     #0
        tax
        rts
