[Setup]
AppName=Hello
AppVersion=1.0
DefaultDirName={tmp}

[Code]
function InitializeSetup(): Boolean;
begin
  MsgBox('Hello, world!', mbInformation, MB_OK);
  Result := False;
end;
