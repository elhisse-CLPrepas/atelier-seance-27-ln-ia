@echo off
cd /d "%~dp0"
echo S27 Automne - Phase 6
echo Ouvrir http://127.0.0.1:8277/ apres le demarrage du serveur.
echo Ctrl+C pour arreter.
call npm.cmd run preview -- --config edition-automne-s27/phase6/vite.config.js
pause
