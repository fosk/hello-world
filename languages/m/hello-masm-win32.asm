; Windows, 32-bit: ml /coff hello.asm /link /subsystem:console kernel32.lib
        .386
        .model flat, stdcall
        option casemap:none

GetStdHandle PROTO :DWORD
WriteFile    PROTO :DWORD, :DWORD, :DWORD, :DWORD, :DWORD
ExitProcess  PROTO :DWORD

        .data
msg     db "Hello, world!", 13, 10
written dd ?

        .code
start:  invoke GetStdHandle, -11
        invoke WriteFile, eax, offset msg, sizeof msg, offset written, 0
        invoke ExitProcess, 0
        end start
