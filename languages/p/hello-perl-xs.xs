#include "EXTERN.h"
#include "perl.h"
#include "XSUB.h"

MODULE = Hello  PACKAGE = Hello

void
hello()
    CODE:
        printf("Hello, world!\n");
