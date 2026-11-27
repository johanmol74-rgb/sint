# Dubbelklik of run: .\publiceer.ps1  -> werkt filmpjeslijst bij en zet alles online
Set-Location $PSScriptRoot
node genereer.mjs
$gh = "C:\Program Files\GitHub CLI\gh.exe"
git add -A
git commit -m "Update surprise"
git push
Write-Host "Klaar! Over ~1 minuut live op https://johanmol74-rgb.github.io/sint/"
