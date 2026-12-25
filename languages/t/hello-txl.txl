define program
    [repeat token]
end define

function main
    match [program]
        P [program]
    construct Greeting [stringlit]
        "Hello, world!"
    construct Message [stringlit]
        Greeting [print]
end function
