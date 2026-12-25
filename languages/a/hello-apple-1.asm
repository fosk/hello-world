; Apple I: ECHO in the Woz Monitor writes A, with bit 7 set
ECHO    = $FFEF
        *= $0300
        LDX #0
LOOP    LDA MSG,X
        BEQ DONE
        ORA #$80
        JSR ECHO
        INX
        BNE LOOP
DONE    JMP $FF1F
MSG     .BYTE $0D,"Hello, world!",0
