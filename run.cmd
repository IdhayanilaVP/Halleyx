@echo off
setlocal

REM One-command runner for Windows.
REM Uses PowerShell to install dependencies and start both servers.

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0run.ps1"
exit /b %ERRORLEVEL%

