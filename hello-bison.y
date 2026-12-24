%{
#include <stdio.h>

int yylex(void) { return 0; }
void yyerror(const char *message) { fputs(message, stderr); }
%}

%%

hello: %empty { puts("Hello, world!"); };

%%

int main(void) { return yyparse(); }
