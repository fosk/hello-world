%lex
%%
\s+     /* skip */
<<EOF>> return 'EOF';
/lex

%start hello
%%

hello
  : EOF { console.log("Hello, world!"); }
  ;
