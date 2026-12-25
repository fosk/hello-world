// hello.ci: mainmodule hello { mainchare Main { entry Main(CkArgMsg*); }; };
#include "hello.decl.h"

class Main : public CBase_Main {
 public:
  Main(CkArgMsg* m) {
    CkPrintf("Hello, world!\n");
    CkExit();
  }
};

#include "hello.def.h"
