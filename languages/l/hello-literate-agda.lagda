\documentclass{article}
\usepackage{agda}
\begin{document}

This module writes a greeting.

\begin{code}
module hello-literate-agda where

open import Agda.Builtin.IO using (IO)
open import Agda.Builtin.Unit using (⊤)
open import Agda.Builtin.String using (String)

postulate putStrLn : String → IO ⊤
{-# FOREIGN GHC import qualified Data.Text as T #-}
{-# COMPILE GHC putStrLn = putStrLn . T.unpack #-}

main : IO ⊤
main = putStrLn "Hello, world!"
\end{code}

\end{document}
