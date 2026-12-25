#include <hip/hip_runtime.h>
#include <stdio.h>

__global__ void hello()
{
    printf("Hello, world!\n");
}

int main()
{
    hipLaunchKernelGGL(hello, dim3(1), dim3(1), 0, 0);
    hipDeviceSynchronize();
    return 0;
}
