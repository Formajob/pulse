# =============================================================================
#  Pulse — publier une mise a jour
#  Commit + push GitHub + deploy Firebase, en une seule commande.
#
#  Usage (PowerShell, dans le dossier pulse) :
#      .\deploy.ps1
#      .\deploy.ps1 -Message "feat: rappels du soir"
#      .\deploy.ps1 -SansDeploy        # commit + push seulement
# =============================================================================
param(
  [string]$Message = "maj Pulse",
  [switch]$SansDeploy
)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

function Etape($n, $t) { Write-Host "`n[$n] $t" -ForegroundColor Cyan }
function Ok($t)       { Write-Host "    OK  $t" -ForegroundColor Green }
function Stop2($t)    { Write-Host "    !!  $t" -ForegroundColor Red; exit 1 }

# --- 0. bon dossier ? ---
if (-not (Test-Path "firebase.json")) { Stop2 "firebase.json absent : lance le script depuis le dossier pulse." }
if (-not (Test-Path ".git"))          { Stop2 "Pas de dépôt git ici. Lance : git init && git remote add origin https://github.com/Formajob/pulse.git" }

# --- 1. reconstruire index.html si bash est disponible ---
Etape 1 "Reconstruction de index.html"
$bash = "C:\Program Files\Git\bin\bash.exe"
if ((Test-Path $bash) -and (Test-Path "build.sh")) {
  & $bash build.sh
  if ($LASTEXITCODE -ne 0) { Stop2 "build.sh a echoue." }
  Ok "index.html reconstruit depuis src.html + app.js"
} else {
  Write-Host "    --  bash absent : on garde le index.html fourni (deja construit)" -ForegroundColor Yellow
}

# --- 2. controle de syntaxe ---
Etape 2 "Controle de syntaxe"
node --check app.js
if ($LASTEXITCODE -ne 0) { Stop2 "app.js contient une erreur de syntaxe." }
Ok "app.js valide"

# --- 3. commit ---
Etape 3 "Commit"
$status = git status --porcelain
if ($status) {
  git add -A
  git commit -m $Message | Out-Null
  Ok "commit : $Message"
} else {
  Write-Host "    --  aucun changement a committer" -ForegroundColor Yellow
}

# --- 4. push ---
Etape 4 "Push vers GitHub"
git push
if ($LASTEXITCODE -ne 0) { Stop2 "push refuse (identifiants ? branche en retard ?)." }
Ok "dépôt à jour : https://github.com/Formajob/pulse"

# --- 5. deploiement ---
if ($SansDeploy) { Write-Host "`nTermine (deploiement ignore)." -ForegroundColor Green; exit 0 }

Etape 5 "Deploiement Firebase Hosting"
firebase deploy --only hosting,firestore:rules
if ($LASTEXITCODE -ne 0) { Stop2 "deploy echoue (firebase login ?)" }

Write-Host "`n== Termine ==" -ForegroundColor Green
Write-Host "   code : https://github.com/Formajob/pulse"
Write-Host "   app  : https://pulse.acx.ma"
Write-Host "   (pense a Ctrl+Shift+R dans le navigateur)`n"
