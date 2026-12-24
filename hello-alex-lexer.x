{
module Main (main) where
}

%wrapper "basic"

tokens :-
  .+  { id }

{
main :: IO ()
main = mapM_ putStrLn (alexScanTokens "Hello, world!")
}
