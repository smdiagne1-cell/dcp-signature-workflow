
param(
  [string]$DisplayName = 'DCP Signature Workflow',
  [string]$RedirectUriApi = 'http://localhost:4000/auth/callback',
  [string]$RedirectUriUi = 'http://localhost:5173'
)

Write-Host 'Ce script suppose que vous êtes connecté à Azure (Connect-AzAccount) et avez les droits AAD.'
Write-Host 'Utilisez Microsoft.Graph PowerShell pour créer l'app (Install-Module Microsoft.Graph).'

# Exemple (à adapter selon vos politiques):
# Connect-MgGraph -Scopes 'Application.ReadWrite.All'
# New-MgApplication -DisplayName $DisplayName -Web @{ RedirectUris = @($RedirectUriApi, $RedirectUriUi) }

Write-Host 'Après création, récupérer CLIENT_ID, TENANT_ID et mettre à jour .env'
