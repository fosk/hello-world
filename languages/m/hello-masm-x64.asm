; Windows on x86-64, ml64
extrn GetStdHandle: proc
extrn WriteFile: proc
extrn ExitProcess: proc

.data
msg     db      "Hello, world!", 13, 10
written dd      0

.code
main proc
        sub     rsp, 40
        mov     ecx, -11                ; STD_OUTPUT_HANDLE
        call    GetStdHandle
        mov     rcx, rax
        lea     rdx, msg
        mov     r8d, 15
        lea     r9, written
        mov     qword ptr [rsp + 32], 0
        call    WriteFile
        xor     ecx, ecx
        call    ExitProcess
main endp
end
