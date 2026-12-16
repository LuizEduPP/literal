# Thin shim → Node installer (canonical runtime). Windows.
param(
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]]$ArgsRemain
)
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Node = $env:LITERAL_HOOK_NODE
if (-not $Node) {
  $cmd = Get-Command node -ErrorAction SilentlyContinue
  if ($cmd) { $Node = $cmd.Source }
}
if (-not $Node) {
  Write-Error "literal install: Node.js 18+ is required for the installer and host hooks. Install from https://nodejs.org"
}
& $Node (Join-Path $Root "installer/install.js") @ArgsRemain
exit $LASTEXITCODE
