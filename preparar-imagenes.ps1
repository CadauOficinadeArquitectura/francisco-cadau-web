$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$source = Join-Path $root "images"
$dest = Join-Path $source "web"
if (!(Test-Path $source)) { throw "No encuentro la carpeta images." }
New-Item -ItemType Directory -Force -Path $dest | Out-Null
$extensions = @(".jpg", ".jpeg", ".tif", ".tiff")
$files = Get-ChildItem $source -Recurse -File | Where-Object {
    $_.FullName -notlike "$dest*" -and $extensions -contains $_.Extension.ToLower()
}
$done = 0
foreach ($file in $files) {
    $relative = $file.FullName.Substring($source.Length).TrimStart('\')
    $relativeDir = Split-Path $relative -Parent
    $targetDir = if ($relativeDir) { Join-Path $dest $relativeDir } else { $dest }
    New-Item -ItemType Directory -Force -Path $targetDir | Out-Null
    $target = Join-Path $targetDir (([IO.Path]::GetFileNameWithoutExtension($file.Name)) + ".jpg")
    $image = [System.Drawing.Image]::FromFile($file.FullName)
    try {
        $max = 2400
        $scale = [Math]::Min(1.0, ($max / [double][Math]::Max($image.Width, $image.Height)))
        $width = [int][Math]::Round($image.Width * $scale)
        $height = [int][Math]::Round($image.Height * $scale)
        $bitmap = [System.Drawing.Bitmap]::new($width, $height)
        try {
            $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
            try {
                $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
                $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
                $graphics.DrawImage($image, 0, 0, $width, $height)
            } finally { $graphics.Dispose() }
            $bitmap.Save($target, [System.Drawing.Imaging.ImageFormat]::Jpeg)
        } finally { $bitmap.Dispose() }
    } finally { $image.Dispose() }
    $done++
}
$raw = Get-ChildItem $source -Recurse -File | Where-Object { $_.FullName -notlike "$dest*" -and @(".cr2", ".arw") -contains $_.Extension.ToLower() }
Write-Host ""
Write-Host "Listo: $done imágenes JPEG preparadas en images\web."
Write-Host "Archivos RAW pendientes de conversión: $($raw.Count)."
$raw | ForEach-Object { Write-Host (" - " + $_.FullName.Substring($source.Length).TrimStart('\')) }
