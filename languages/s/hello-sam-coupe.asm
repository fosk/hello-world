; SAM Coupé: RST 16 writes the character in A
        ORG 32768
        LD HL,MSG
LOOP:   LD A,(HL)
        AND A
        RET Z
        RST 16
        INC HL
        JR LOOP
MSG:    DEFM "Hello, world!"
        DEFB 13,0
