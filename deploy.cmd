@echo off
REM ===========================================================================
REM  Pulse - publier une mise a jour (lanceur Windows)
REM
REM  Double-clic  : deploie avec un message par defaut
REM  En PowerShell: .\deploy.cmd -Message "feat: mon changement"
REM
REM  Ce lanceur appelle deploy.ps1 en contournant la strategie d'execution
REM  de Windows (-ExecutionPolicy Bypass). Rien n'est modifie sur le systeme :
REM  le contournement ne vaut que pour cette execution.
REM ===========================================================================
setlocal
cd /d "%~dp0"

echo.
echo   Pulse - publication en cours...
echo.

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0deploy.ps1" %*
set "CODE=%ERRORLEVEL%"

echo.
if "%CODE%"=="0" (
  echo   Termine sans erreur.
) else (
  echo   Echec ^(code %CODE%^). Lis les messages ci-dessus.
)

REM si lance par double-clic (aucun argument), on laisse la fenetre ouverte
if "%~1"=="" pause

exit /b %CODE%
