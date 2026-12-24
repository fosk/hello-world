#include <stdio.h>

%%{
    machine hello;
    main := any @{ puts("Hello, world!"); };
    write data;
}%%

int main(void)
{
    const char *p = "x", *pe = p + 1;
    int cs;
    %% write init;
    %% write exec;
    return 0;
}
