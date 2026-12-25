* FLEX for the 6800: PSTRNG writes a string that ends with 4
PSTRNG  EQU     $AD1E
WARMS   EQU     $AD03
        ORG     $A100
START   LDX     #MSG
        JSR     PSTRNG
        JMP     WARMS
MSG     FCC     /Hello, world!/
        FCB     4
        END     START
