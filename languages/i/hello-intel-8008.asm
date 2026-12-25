; Intel 8008, original mnemonics: each letter goes to output port 10 (octal)
        ORG 0
        LHI 0
        LLI MSG
NEXT:   LAM                     ; the character at HL
        NDA
        JTZ DONE
        OUT 10
        INL
        JMP NEXT
DONE:   HLT
MSG:    DATA "Hello, world!", 0
        END
