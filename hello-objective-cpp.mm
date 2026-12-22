#import <Foundation/Foundation.h>
#include <iostream>

int main()
{
    @autoreleasepool {
        std::cout << [@"Hello, world!" UTF8String] << std::endl;
    }
}
