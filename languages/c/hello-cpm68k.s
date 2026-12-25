* CP/M-68K: BDOS function 9 through trap 2
        .text
start:  move.w  #9,d0
        move.l  #msg,d1
        trap    #2
        move.w  #0,d0
        trap    #2
        .data
msg:    .dc.b   'Hello, world!',13,10,'$'
        .end
