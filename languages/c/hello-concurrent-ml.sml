fun main () =
  let
    val ch : string CML.chan = CML.channel ()
    val _ = CML.spawn (fn () => CML.send (ch, "Hello, world!\n"))
  in
    TextIO.print (CML.recv ch)
  end

val _ = RunCML.doit (main, NONE)
