%%

%class Hello
%int

%{
  public static void main(String[] args) throws java.io.IOException {
    new Hello(new java.io.StringReader("Hello, world!")).yylex();
  }
%}

%%

.+  { System.out.println(yytext()); }
