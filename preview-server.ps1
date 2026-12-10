# Local preview server for the wedding site (Windows PowerShell, no installs needed).
# Usage:  powershell -ExecutionPolicy Bypass -File preview-server.ps1
# Then open http://localhost:8080/  (guest links generator: http://localhost:8080/admin.html)
param([int]$Port = 8080)
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$types = @{ ".html"="text/html; charset=utf-8"; ".css"="text/css; charset=utf-8"; ".js"="text/javascript; charset=utf-8";
  ".svg"="image/svg+xml"; ".png"="image/png"; ".jpg"="image/jpeg"; ".jpeg"="image/jpeg"; ".webp"="image/webp"; ".avif"="image/avif";
  ".gif"="image/gif"; ".mp4"="video/mp4"; ".webm"="video/webm"; ".mp3"="audio/mpeg"; ".m4a"="audio/mp4"; ".pdf"="application/pdf";
  ".ics"="text/calendar"; ".json"="application/json"; ".ico"="image/x-icon"; ".txt"="text/plain; charset=utf-8" }
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Serving $Root at http://localhost:$Port/  (Ctrl+C to stop)"
while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  try {
    $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
    if ($path -eq '' -or $path.EndsWith('/')) { $path += 'index.html' }
    $file = [IO.Path]::GetFullPath((Join-Path $Root $path))
    if (-not $file.StartsWith($Root) -or -not (Test-Path $file -PathType Leaf)) { $ctx.Response.StatusCode = 404 }
    else {
      $ext = [IO.Path]::GetExtension($file).ToLower()
      $ctx.Response.ContentType = $(if ($types.ContainsKey($ext)) { $types[$ext] } else { "application/octet-stream" })
      $bytes = [IO.File]::ReadAllBytes($file)
      $ctx.Response.ContentLength64 = $bytes.Length
      $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    }
  } catch { $ctx.Response.StatusCode = 500 } finally { $ctx.Response.Close() }
}
