$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$source = Join-Path $root "images"
$dest = Join-Path $source "web"

if (!(Test-Path -LiteralPath $source)) {
    throw "No encuentro la carpeta images."
}

# Reconstruir SOLO las copias optimizadas. Las carpetas originales no se modifican.
if (Test-Path -LiteralPath $dest) {
    Remove-Item -LiteralPath $dest -Recurse -Force
}
New-Item -ItemType Directory -Force -Path $dest | Out-Null

$extensions = @(".jpg", ".jpeg", ".tif", ".tiff")
$files = Get-ChildItem -LiteralPath $source -Recurse -File | Where-Object {
    $_.FullName -notlike "$dest*" -and $extensions -contains $_.Extension.ToLowerInvariant()
} | Sort-Object FullName

$done = 0
$errors = @()

foreach ($file in $files) {
    $relative = $file.FullName.Substring($source.Length).TrimStart('\')
    $relativeDir = Split-Path $relative -Parent
    $targetDir = if ($relativeDir) { Join-Path $dest $relativeDir } else { $dest }
    New-Item -ItemType Directory -Force -Path $targetDir | Out-Null

    # Mantener el nombre original (sin la última extensión) y generar JPEG.
    $targetName = [IO.Path]::GetFileNameWithoutExtension($file.Name) + ".jpg"
    $target = Join-Path $targetDir $targetName

    try {
        $image = [System.Drawing.Image]::FromFile($file.FullName)
        try {
            # Aplicar la orientación EXIF antes de redimensionar.
            # Algunos visores de Windows la interpretan, pero la conversión anterior no.
            try {
                $orientation = $image.GetPropertyItem(0x0112).Value[0]
                switch ([int]$orientation) {
                    2 { $image.RotateFlip([System.Drawing.RotateFlipType]::RotateNoneFlipX) }
                    3 { $image.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipNone) }
                    4 { $image.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipX) }
                    5 { $image.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipX) }
                    6 { $image.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipNone) }
                    7 { $image.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipX) }
                    8 { $image.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipNone) }
                }
            } catch {
                # Si la foto no tiene metadatos EXIF de orientación, se usa tal como está.
            }

            $max = 2400
            $scale = [Math]::Min(1.0, ($max / [double][Math]::Max($image.Width, $image.Height)))
            $width = [Math]::Max(1, [int][Math]::Round($image.Width * $scale))
            $height = [Math]::Max(1, [int][Math]::Round($image.Height * $scale))
            $bitmap = [System.Drawing.Bitmap]::new($width, $height)
            try {
                $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
                try {
                    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
                    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
                    $graphics.DrawImage($image, 0, 0, $width, $height)
                } finally {
                    $graphics.Dispose()
                }
                $bitmap.Save($target, [System.Drawing.Imaging.ImageFormat]::Jpeg)
            } finally {
                $bitmap.Dispose()
            }
        } finally {
            $image.Dispose()
        }
        $done++
    } catch {
        $errors += ($file.FullName + " -- " + $_.Exception.Message)
    }
}

$raw = Get-ChildItem -LiteralPath $source -Recurse -File | Where-Object {
    $_.FullName -notlike "$dest*" -and @(".cr2", ".arw") -contains $_.Extension.ToLowerInvariant()
}

Write-Host ""
Write-Host "Fotografías originales encontradas: $($files.Count)"
Write-Host "JPEG preparados correctamente: $done"
Write-Host "Errores: $($errors.Count)"
$errors | ForEach-Object { Write-Host ("ERROR: " + $_) }
Write-Host "Archivos RAW que se dejaron intactos: $($raw.Count)"
