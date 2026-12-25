// Go's own assembler, Linux on amd64. The Go side only declares: func hello()
#include "textflag.h"

DATA msg<>+0(SB)/8, $"Hello, w"
DATA msg<>+8(SB)/6, $"orld!\n"
GLOBL msg<>(SB), RODATA, $16
// The text above is Hello, world! split in two words

TEXT ·hello(SB), NOSPLIT, $0
	MOVQ $1, AX             // write
	MOVQ $1, DI
	LEAQ msg<>(SB), SI
	MOVQ $14, DX
	SYSCALL
	RET
