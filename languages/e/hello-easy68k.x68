* EASy68K simulator: task 13 of trap 15 writes a line
        ORG     $1000
START:  LEA     MSG,A1
        MOVE.B  #13,D0
        TRAP    #15
        SIMHALT
MSG     DC.B    'Hello, world!',0
        END     START
