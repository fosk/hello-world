#include <metal_stdlib>
#include <metal_logging>

kernel void hello()
{
    metal::os_log_default.log("Hello, world!");
}
