rule hello = parse
  | eof { print_endline "Hello, world!" }

{
  let () = hello (Lexing.from_string "")
}
