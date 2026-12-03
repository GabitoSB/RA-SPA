$gcloud = Get-Command gcloud.cmd -ErrorAction SilentlyContinue
if ($gcloud) {
  $gcloud = $gcloud.Source
} else {
  $gcloud = Join-Path $env:LOCALAPPDATA "Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd"
}

if (-not (Test-Path $gcloud)) {
  Write-Error "No encuentro gcloud. Abre una terminal nueva e inténtalo de nuevo."
  exit 1
}

& $gcloud run deploy ra-spa `
  --source . `
  --project ra-spa `
  --region southamerica-west1 `
  --allow-unauthenticated `
  --memory 256Mi `
  --cpu 1 `
  --min-instances 0 `
  --max-instances 2 `
  --quiet

if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host ""
Write-Host "Listo: https://ra-spa-907313876865.southamerica-west1.run.app"
