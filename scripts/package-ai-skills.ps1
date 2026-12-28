$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$publicRoot = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..\public\skills'))
$expected = @{
  'narrative-mv' = @(
    'narrative-mv/SKILL.md',
    'narrative-mv/references/aesthetic-review-prompt.md',
    'narrative-mv/references/technical-checklist.md'
  )
  'lyric-action-mv' = @(
    'lyric-action-mv/SKILL.md',
    'lyric-action-mv/references/event-contract.md',
    'lyric-action-mv/references/review-gates.md',
    'lyric-action-mv/references/token-budget.md'
  )
}

foreach ($skill in $expected.Keys) {
  $source = Join-Path $publicRoot $skill
  $destination = Join-Path $publicRoot "$skill.zip"
  if (Test-Path -LiteralPath $destination) { Remove-Item -LiteralPath $destination -Force -Confirm:$false }
  $archive = [System.IO.Compression.ZipFile]::Open($destination, [System.IO.Compression.ZipArchiveMode]::Create)
  try {
    Get-ChildItem -LiteralPath $source -File -Recurse | Sort-Object FullName | ForEach-Object {
      $entryName = $_.FullName.Substring($publicRoot.Length).TrimStart('\', '/').Replace('\', '/')
      [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
        $archive, $_.FullName, $entryName, [System.IO.Compression.CompressionLevel]::Optimal
      ) | Out-Null
    }
  } finally {
    $archive.Dispose()
  }

  $check = [System.IO.Compression.ZipFile]::OpenRead($destination)
  try {
    $names = @($check.Entries | ForEach-Object FullName | Sort-Object)
    if ($names | Where-Object { $_.Contains('\') }) { throw "Non-standard ZIP paths in $destination" }
    if (Compare-Object $names ($expected[$skill] | Sort-Object)) { throw "Unexpected archive contents in $destination" }
    "$skill.zip"
    $names | ForEach-Object { "  $_" }
  } finally {
    $check.Dispose()
  }
}
