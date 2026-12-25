IDEAL
MODEL small
STACK 100h

DATASEG
text    db "Hello, world!", 13, 10, '$'

CODESEG
start:
        mov     ax, @data
        mov     ds, ax
        mov     dx, offset text
        mov     ah, 9
        int     21h
        mov     ax, 4C00h
        int     21h
END start
