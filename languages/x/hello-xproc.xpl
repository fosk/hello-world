<?xml version="1.0" encoding="UTF-8"?>
<p:declare-step xmlns:p="http://www.w3.org/ns/xproc" version="1.0">
  <p:output port="result"/>
  <p:identity>
    <p:input port="source">
      <p:inline>
        <greeting>Hello, world!</greeting>
      </p:inline>
    </p:input>
  </p:identity>
</p:declare-step>
