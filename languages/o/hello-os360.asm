HELLO    START 0
         SAVE  (14,12)
         BALR  12,0
         USING *,12
         ST    13,SAVE+4
         LA    13,SAVE
         WTO   'Hello, world!',ROUTCDE=11,DESC=7
         L     13,SAVE+4
         RETURN (14,12),RC=0
SAVE     DS    18F
         END   HELLO
