Nonterminals greeting.
Terminals atom.
Rootsymbol greeting.

greeting -> atom : '$1'.

Erlang code.

-export([main/0]).

main() -> io:format("Hello, world!~n").
