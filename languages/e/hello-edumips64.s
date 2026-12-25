; MIPS64 simulator, system call 5 is printf
        .data
text:   .asciiz "Hello, world!\n"
params: .space  8

        .code
        daddi   r5, r0, text
        sw      r5, params(r0)
        daddi   r14, r0, params
        syscall 5
        syscall 0
