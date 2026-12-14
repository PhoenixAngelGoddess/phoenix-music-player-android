# Generate Phoenix adaptive + legacy launcher icons from phoenix_master.png
$ErrorActionPreference = "Stop"
$root = "C:\Users\Queen\Doubao\chats\2026-12-14\new-chat\phoenix-music-player"
$master = Join-Path $root "brand\phoenix_master.png"
$res = Join-Path $root "android\app\src\main\res"

Add-Type -AssemblyName System.Drawing

$densities = @{
  "mipmap-mdpi"    = 48
  "mipmap-hdpi"    = 72
  "mipmap-xhdpi"   = 96
  "mipmap-xxhdpi"  = 144
  "mipmap-xxxhdpi" = 192
}

$src = [System.Drawing.Image]::FromFile($master)

function Resize-Center($image, $size, $scale) {
  $bmp = New-Object System.Drawing.Bitmap($size, $size)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.Clear([System.Drawing.Color]::FromArgb(10,10,12))
  $inner = [int]($size * $scale)
  $off = [int](($size - $inner) / 2)
  $g.DrawImage($image, $off, $off, $inner, $inner)
  $g.Dispose()
  return $bmp
}

foreach ($dir in $densities.Keys) {
  $size = $densities[$dir]
  $outDir = Join-Path $res $dir
  New-Item -ItemType Directory -Force -Path $outDir | Out-Null

  # 1) legacy square (full bleed black + phoenix)
  $square = Resize-Center $src $size 1.0
  $square.Save((Join-Path $outDir "ic_launcher.png"), [System.Drawing.Imaging.ImageFormat]::Png)
  $square.Dispose()

  # 2) legacy round (circular mask)
  $round = New-Object System.Drawing.Bitmap($size, $size)
  $rg = [System.Drawing.Graphics]::FromImage($round)
  $rg.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $path.AddEllipse(0, 0, $size, $size)
  $rg.Clip = New-Object System.Drawing.Region($path)
  $inner = $size
  $rg.DrawImage($src, 0, 0, $inner, $inner)
  $rg.Dispose()
  $path.Dispose()
  $round.Save((Join-Path $outDir "ic_launcher_round.png"), [System.Drawing.Imaging.ImageFormat]::Png)
  $round.Dispose()

  # 3) adaptive foreground: phoenix scaled to 74% on black safe-zone canvas
  $fg = Resize-Center $src $size 0.74
  $fg.Save((Join-Path $outDir "ic_launcher_foreground.png"), [System.Drawing.Imaging.ImageFormat]::Png)
  $fg.Dispose()

  Write-Output "generated $dir ($size)"
}

$src.Dispose()
Write-Output "ICONS DONE"
