; KIM-1: OUTCH in the monitor ROM writes A to the terminal, and may change Y
OUTCH   = $1EA0
        *= $0200
        LDX #0
LOOP    LDA MSG,X
        BEQ DONE
        JSR OUTCH
        INX
        BNE LOOP
DONE    JMP $1C4F
MSG     .BYTE "Hello, world!",$0D,$0A,0
