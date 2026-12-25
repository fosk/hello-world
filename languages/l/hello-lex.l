%{
#include <stdio.h>
%}
%%
.|\n    ;
%%
yywrap() { return 1; }

main()
{
    printf("Hello, world!\n");
}
