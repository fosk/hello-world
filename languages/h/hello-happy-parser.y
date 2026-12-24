{
module Main (main) where
}

%name hello
%tokentype { () }
%error { error "unexpected token" }
%token x { () }

%%

Hello : { "Hello, world!" }

{
main :: IO ()
main = putStrLn (hello [])
}
