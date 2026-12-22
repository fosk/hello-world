(* synthesize *)
module mkHello(Empty);
  rule hello;
    $display("Hello, world!");
    $finish;
  endrule
endmodule
