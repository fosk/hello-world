greeting --> "Hello, world!".

:- initialization((phrase(greeting, Codes), format("~s~n", [Codes]), halt)).
