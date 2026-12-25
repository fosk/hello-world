%{
#include <stdio.h>
int yylex() { return 0; }
yyerror(s) char *s; { }
%}
%%
hello:  { printf("Hello, world!\n"); }
    ;
%%
main()
{
    return yyparse();
}
