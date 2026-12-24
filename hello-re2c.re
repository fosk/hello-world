#include <stdio.h>

int main(void)
{
    const char *YYCURSOR = "";
    /*!re2c
        re2c:define:YYCTYPE = "unsigned char";
        re2c:yyfill:enable = 0;

        * { puts("Hello, world!"); return 0; }
    */
}
