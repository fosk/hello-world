#include <stdio.h>
#include <upc.h>

int main(void)
{
    if (MYTHREAD == 0)
        printf("Hello, world!\n");
    upc_barrier;
    return 0;
}
