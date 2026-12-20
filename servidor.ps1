# Servidor mínimo para Windows sin Python (PowerShell). Solo accesible desde este equipo.
param([int]$Puerto = 8080)
$raiz = Split-Path -Parent $MyInvocation.MyCommand.Path
$mime = @{".html"="text/html; charset=utf-8";".js"="text/javascript";".css"="text/css";".json"="application/json";".webmanifest"="application/manifest+json";".png"="image/png";".svg"="image/svg+xml";".ico"="image/x-icon"}
$l = New-Object System.Net.HttpListener
$l.Prefixes.Add("http://localhost:$Puerto/")
$l.Start()
$url = "http://localhost:$Puerto/"
Write-Host "`n  DIGITALIA · servidor en marcha: $url`n  Para parar: cierra esta ventana o pulsa Ctrl + C`n"
$edge = @("$env:ProgramFiles (x86)\Microsoft\Edge\Application\msedge.exe","$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe","$env:ProgramFiles\Google\Chrome\Application\chrome.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if ($edge) { Start-Process $edge "--app=$url" } else { Start-Process $url }
while ($l.IsListening) {
  $c = $l.GetContext(); $ruta = $c.Request.Url.LocalPath.TrimStart("/"); if ($ruta -eq "") { $ruta = "index.html" }
  $f = Join-Path $raiz $ruta
  if ((Test-Path $f -PathType Leaf) -and ($f.StartsWith($raiz))) {
    $b = [IO.File]::ReadAllBytes($f); $e = [IO.Path]::GetExtension($f).ToLower()
    $c.Response.ContentType = $(if ($mime[$e]) { $mime[$e] } else { "application/octet-stream" }); $c.Response.OutputStream.Write($b, 0, $b.Length)
  } else { $c.Response.StatusCode = 404 }
  $c.Response.Close()
}
