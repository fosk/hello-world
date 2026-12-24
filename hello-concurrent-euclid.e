var hello: module
include '%IO1'

initially
  imports(var IO)
  begin
    IO.PutString('Hello, world!$N')
  end
end module
