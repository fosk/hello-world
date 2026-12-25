* Apple IIGS, Merlin 16+: Text Tools through the toolbox dispatcher
        rel
        dsk hello.l
        mx %00
        phk
        plb
        pea #^msg
        pea #msg
        ldx #$1a0c              ; WriteLine takes a Pascal string
        jsl $e10000
        jsl $e100a8             ; GS/OS
        dw $2029                ; Quit
        adrl quit
quit    dw 0
msg     str 'Hello, world!'
