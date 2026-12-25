* Color Computer: Color BASIC keeps the address of its output routine at $A002
CHROUT  EQU     $A002
        ORG     $3000
START   LEAX    MSG,PCR
LOOP    LDA     ,X+
        BEQ     DONE
        JSR     [CHROUT]
        BRA     LOOP
DONE    RTS
MSG     FCC     /Hello, world!/
        FCB     13,0
        END     START
