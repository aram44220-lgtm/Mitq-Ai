$ErrorActionPreference = 'Stop'

$compiler = 'C:\msys2\ucrt64\bin\g++.exe'
$includeRoot = 'C:\msys2\ucrt64\include'
$libraryRoot = 'C:\msys2\ucrt64\lib'
$output = 'mitq_backend.exe'

if (-not (Test-Path -LiteralPath $compiler)) {
  throw "MSYS2 UCRT64 g++ was not found at $compiler. Install MSYS2 UCRT64 or update this path."
}

Push-Location $PSScriptRoot
try {
  & $compiler `
    -std=c++20 `
    -O2 `
    -Ithird_party `
    "-I$includeRoot" `
    'src/main.cpp' `
    '-o' $output `
    "-L$libraryRoot" `
    '-lssl' '-lcrypto' '-lws2_32' '-lcrypt32'

  if ($LASTEXITCODE -ne 0) {
    throw "Backend compilation failed with exit code $LASTEXITCODE."
  }
} finally {
  Pop-Location
}

Write-Host "Built $(Join-Path $PSScriptRoot $output)"
Write-Host 'Before running locally, make MSYS2 DLLs available:'
Write-Host '$env:Path = "C:\msys2\ucrt64\bin;$env:Path"'
Write-Host '.\mitq_backend.exe'
