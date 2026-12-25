; RCA 1802 with the Elf/OS BIOS
        ORG     2000H
        SEP     4               ; SCALL
        DW      0FF66H          ; F_INMSG writes the text that follows
        DB      'Hello, world!',13,10,0
        SEP     5               ; SRET, back to the system
        END
