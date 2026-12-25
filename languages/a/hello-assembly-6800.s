* Prints a string that ends with EOT through the MIKBUG monitor
PDATA1  EQU     $E07E
CONTRL  EQU     $E0E3

        ORG     $0100
START   LDX     #TEXT
        JSR     PDATA1
        JMP     CONTRL

TEXT    FCC     "Hello, world!"
        FCB     $0D,$0A,$04
        END     START
