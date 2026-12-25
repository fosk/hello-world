; Altair 8800 with an 88-2SIO serial board: status on port 10H, data on 11H
        ORG     0
        MVI     A,3             ; reset the 6850
        OUT     10H
        MVI     A,11H           ; 8 bits, 2 stop bits
        OUT     10H
        LXI     H,MSG
NEXT:   MOV     A,M
        ORA     A
        JZ      DONE
        MOV     B,A
WAIT:   IN      10H
        ANI     2               ; transmitter empty?
        JZ      WAIT
        MOV     A,B
        OUT     11H
        INX     H
        JMP     NEXT
DONE:   HLT
MSG:    DB      'Hello, world!',13,10,0
        END
