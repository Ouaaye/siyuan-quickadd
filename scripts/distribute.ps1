param(
    [Parameter(Mandatory = $true)]
    [ValidateSet("Package", "Deploy")]
    [string]$Mode,

    [string]$Target
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$files = @("index.js", "index.css", "plugin.json", "README.md", "README.zh-CN.md", "LICENSE", "icon.png")
$folders = @("src", "i18n", "assets")
$paths = @($files + $folders | ForEach-Object { Get-Item -LiteralPath (Join-Path $root $_) })

if ($Mode -eq "Package") {
    $packagePath = Join-Path $root "package.zip"
    Compress-Archive -LiteralPath $paths.FullName -DestinationPath $packagePath -CompressionLevel Optimal -Force
    Write-Host "Created $packagePath"
    return
}

if (-not $Target) {
    throw 'Pass the installed plugin directory with -Target.'
}
$targetFolder = Get-Item -LiteralPath $Target
$sourceFolder = Get-Item -LiteralPath $root
if (-not $targetFolder.PSIsContainer -or $targetFolder.Name -ne "siyuan-quickadd" -or $targetFolder.FullName -eq $sourceFolder.FullName -or (Test-Path -LiteralPath (Join-Path $targetFolder.FullName ".git") -PathType Leaf)) {
    throw 'Choose the installed siyuan-quickadd plugin directory.'
}
$manifestPath = Join-Path $targetFolder.FullName "plugin.json"
$manifest = Get-Content -LiteralPath $manifestPath -Raw -Encoding UTF8 | ConvertFrom-Json
if ($manifest.name -ne "siyuan-quickadd") {
    throw 'The target plugin manifest is not for siyuan-quickadd.'
}

Copy-Item -LiteralPath $paths.FullName -Destination $targetFolder.FullName -Recurse -Force
Write-Host "Deployed to $($targetFolder.FullName)"
