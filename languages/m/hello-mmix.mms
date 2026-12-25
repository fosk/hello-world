        LOC   #100
Main    GETA  $255,Text
        TRAP  0,Fputs,StdOut
        TRAP  0,Halt,0
Text    BYTE  "Hello, world!",#a,0
