param([Parameter(Mandatory=$true)][string]$Message)
# One command: deploy the site, then commit and push tracked-file changes.
# New files must be added once by hand with: git add <file>
Set-Location $PSScriptRoot
.\deploy-frontend.ps1
if ($LASTEXITCODE -ne 0) { Write-Host "Deploy failed - nothing committed." -ForegroundColor Red; exit 1 }
git add -u
git commit -m $Message
git push
Write-Host "Shipped: deployed, committed and pushed." -ForegroundColor Green
