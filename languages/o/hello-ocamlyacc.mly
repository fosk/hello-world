%token EOF
%start hello
%type <unit> hello

%%

hello:
  EOF { print_endline "Hello, world!" }
;

%%

let () = hello (fun _ -> EOF) (Lexing.from_string "")
