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
    Add-Type -AssemblyName System.IO.Compression
    Add-Type -AssemblyName System.IO.Compression.FileSystem

    $packagePath = Join-Path $root "package.zip"
    $rootPrefix = $root.TrimEnd("\", "/") + [System.IO.Path]::DirectorySeparatorChar
    if (Test-Path -LiteralPath $packagePath) {
        Remove-Item -LiteralPath $packagePath -Force
    }

    $stream = [System.IO.File]::Open($packagePath, [System.IO.FileMode]::CreateNew)
    try {
        $archive = [System.IO.Compression.ZipArchive]::new($stream, [System.IO.Compression.ZipArchiveMode]::Create)
        try {
            foreach ($path in $paths) {
                $packageFiles = if ($path.PSIsContainer) {
                    Get-ChildItem -LiteralPath $path.FullName -File -Recurse | Sort-Object FullName
                } else {
                    $path
                }

                foreach ($file in $packageFiles) {
                    $entryName = $file.FullName.Substring($rootPrefix.Length).Replace("\", "/")
                    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
                        $archive,
                        $file.FullName,
                        $entryName,
                        [System.IO.Compression.CompressionLevel]::Optimal
                    ) | Out-Null
                }
            }
        } finally {
            $archive.Dispose()
        }
    } finally {
        $stream.Dispose()
    }

    $checkArchive = [System.IO.Compression.ZipFile]::OpenRead($packagePath)
    try {
        $invalidEntries = @($checkArchive.Entries | Where-Object { $_.FullName.Contains("\") })
        if ($invalidEntries.Count -gt 0) {
            Remove-Item -LiteralPath $packagePath -Force
            throw "package.zip contains invalid backslash paths: $($invalidEntries.FullName -join ', ')"
        }
    } finally {
        $checkArchive.Dispose()
    }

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
