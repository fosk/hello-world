; MS-DOS .EXE, MASM or TASM
        .model  small
        .stack  100h

        .data
msg     db      'Hello, world!', 13, 10, '$'

        .code
start:
        mov     ax, @data
        mov     ds, ax
        mov     ah, 9
        mov     dx, offset msg
        int     21h
        mov     ax, 4C00h
        int     21h
        end     start
