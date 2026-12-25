* FLEX for the 6809: PSTRNG writes a string that ends with 4
PSTRNG  EQU     $CD1E
WARMS   EQU     $CD03
        ORG     $C100
START   LDX     #MSG
        JSR     PSTRNG
        JMP     WARMS
MSG     FCC     /Hello, world!/
        FCB     4
        END     START
