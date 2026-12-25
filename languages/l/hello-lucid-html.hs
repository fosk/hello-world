{-# LANGUAGE OverloadedStrings #-}
import Lucid

main :: IO ()
main = print (p_ "Hello, world!" :: Html ())
