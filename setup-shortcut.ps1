# One-time setup: builds a custom app icon and creates a Desktop shortcut.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

Add-Type -AssemblyName System.Drawing

# --- 1. Draw a 256x256 app icon (teal-to-violet rounded square + "PP") ---
$size = 256
$bmp  = New-Object System.Drawing.Bitmap($size, $size)
$g    = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode     = 'AntiAlias'
$g.TextRenderingHint = 'AntiAliasGridFit'
$g.Clear([System.Drawing.Color]::Transparent)

# Rounded-rect background
$rect   = New-Object System.Drawing.Rectangle(8, 8, 240, 240)
$radius = 48
$path   = New-Object System.Drawing.Drawing2D.GraphicsPath
$path.AddArc($rect.X, $rect.Y, $radius, $radius, 180, 90)
$path.AddArc($rect.Right - $radius, $rect.Y, $radius, $radius, 270, 90)
$path.AddArc($rect.Right - $radius, $rect.Bottom - $radius, $radius, $radius, 0, 90)
$path.AddArc($rect.X, $rect.Bottom - $radius, $radius, $radius, 90, 90)
$path.CloseFigure()

$brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
  $rect,
  [System.Drawing.Color]::FromArgb(95, 208, 187),
  [System.Drawing.Color]::FromArgb(155, 132, 214),
  45.0)
$g.FillPath($brush, $path)

# "PP" text
$font   = New-Object System.Drawing.Font('Segoe UI', 104, [System.Drawing.FontStyle]::Bold)
$fmt    = New-Object System.Drawing.StringFormat
$fmt.Alignment     = 'Center'
$fmt.LineAlignment = 'Center'
$white  = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(19, 20, 21))
$g.DrawString('PP', $font, $white, (New-Object System.Drawing.RectangleF(8, 0, 240, 248)), $fmt)
$g.Dispose()

# Save PNG to memory
$ms = New-Object System.IO.MemoryStream
$bmp.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png)
$png = $ms.ToArray()
$ms.Dispose(); $bmp.Dispose()

# --- 2. Wrap the PNG in a minimal .ico container (PNG-in-ICO, Vista+) ---
$icoPath = Join-Path $root 'icon.ico'
$fs = [System.IO.File]::Create($icoPath)
$bw = New-Object System.IO.BinaryWriter($fs)
$bw.Write([UInt16]0)      # reserved
$bw.Write([UInt16]1)      # type = icon
$bw.Write([UInt16]1)      # image count
$bw.Write([Byte]0)        # width  (0 = 256)
$bw.Write([Byte]0)        # height (0 = 256)
$bw.Write([Byte]0)        # color palette
$bw.Write([Byte]0)        # reserved
$bw.Write([UInt16]1)      # color planes
$bw.Write([UInt16]32)     # bits per pixel
$bw.Write([UInt32]$png.Length)  # image size
$bw.Write([UInt32]22)     # offset to image data
$bw.Write($png)
$bw.Flush(); $bw.Close(); $fs.Close()

# --- 3. Create the Desktop shortcut ---
$desktop  = [Environment]::GetFolderPath('Desktop')
$lnkPath  = Join-Path $desktop 'Pure Poker Website.lnk'
$launcher = Join-Path $root 'launch.ps1'

$wsh = New-Object -ComObject WScript.Shell
$sc  = $wsh.CreateShortcut($lnkPath)
$sc.TargetPath       = "$env:SystemRoot\System32\WindowsPowerShell\v1.0\powershell.exe"
$sc.Arguments        = "-ExecutionPolicy Bypass -WindowStyle Hidden -File `"$launcher`""
$sc.WorkingDirectory = $root
$sc.IconLocation     = "$icoPath,0"
$sc.Description       = 'Pure Poker Website'
$sc.WindowStyle      = 7   # minimized (the PowerShell host is hidden anyway)
$sc.Save()

Write-Host "Created icon:     $icoPath"
Write-Host "Created shortcut: $lnkPath"

