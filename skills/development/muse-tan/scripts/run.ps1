param([Parameter(Mandatory)][ValidateSet('check','post','thread','instagram','pdf')][string]$Mode,[string]$Target)
$ErrorActionPreference = 'Stop'
$config = Get-Content (Join-Path $PSScriptRoot '../local.json') -Raw -Encoding utf8 | ConvertFrom-Json
& $config.python -B -X utf8 (Join-Path $PSScriptRoot 'read.py') $Mode $Target
if ($LASTEXITCODE) { throw "Muse-tan failed ($LASTEXITCODE)" }
