#include "printf.h"

module HelloC {
  uses interface Boot;
}
implementation {
  event void Boot.booted() {
    printf("Hello, world!\n");
    printfflush();
  }
}
