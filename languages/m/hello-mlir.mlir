llvm.mlir.global internal constant @text("Hello, world!\00") {addr_space = 0 : i32}

llvm.func @puts(!llvm.ptr) -> i32

llvm.func @main() -> i32 {
  %text = llvm.mlir.addressof @text : !llvm.ptr
  %result = llvm.call @puts(%text) : (!llvm.ptr) -> i32
  %zero = llvm.mlir.constant(0 : i32) : i32
  llvm.return %zero : i32
}
