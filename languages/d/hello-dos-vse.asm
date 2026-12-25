HELLO    START 0
         BALR  12,0
         USING *,12
         EXCP  CONSCCB
         WAIT  CONSCCB
         EOJ
CONSCCB  CCB   SYSLOG,CONSCCW
CONSCCW  CCW   X'09',MSG,X'20',L'MSG
MSG      DC    C'Hello, world!'
         END   HELLO
