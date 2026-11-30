@echo off
title Auto Deploy - Peti Mati Idaman
color 0b
echo ==============================================
echo    AUTO DEPLOY: LAST RIDE LUXURY (MANADO)
echo ==============================================
echo.

cd /d "%~dp0"
set "GIT_CMD=%LOCALAPPDATA%\Programs\MinGit\cmd\git.exe"

if not exist "%GIT_CMD%" (
    set "GIT_CMD=git"
)

echo [1/3] Menyiapkan file perubahan...
"%GIT_CMD%" add .

echo [2/3] Menyimpan perubahan (commit)...
"%GIT_CMD%" commit -m "Auto deploy: update website %date% %time%"

echo [3/3] Mengirim perubahan ke GitHub...
"%GIT_CMD%" push -u origin main

echo.
if %errorlevel% equ 0 (
    echo ==============================================
    echo  BERHASIL! File terkirim ke GitHub!
    echo  Buka: https://safariit.github.io/peti-mati-idaman/
    echo ==============================================
) else (
    echo ==============================================================
    echo  PERHATIAN: GitHub butuh izin akses (Personal Access Token).
    echo ==============================================================
    echo.
    echo  Agar otomatis seterusnya tanpa tanya password lagi:
    echo  1. Buka https://github.com/settings/tokens
    echo  2. Klik "Generate new token (classic)", centang "repo"
    echo  3. Copy token tersebut, lalu paste di bawah ini:
    echo.
    set /p "TOKEN=Paste GitHub Token Anda di sini (atau tekan ENTER): "
    if not "%TOKEN%"=="" (
        "%GIT_CMD%" remote set-url origin https://%TOKEN%@github.com/SafariIT/peti-mati-idaman.git
        echo.
        echo Mencoba kirim ulang dengan token Anda...
        "%GIT_CMD%" push -u origin main
        if %errorlevel% equ 0 (
            echo.
            echo BERHASIL! Token tersimpan, sekarang deploy otomatis sukses!
            echo Buka: https://safariit.github.io/peti-mati-idaman/
        )
    ) else (
        echo.
        echo Jika tidak memakai token, Anda bisa langsung drag & drop file
        echo ke halaman GitHub di browser:
        echo https://github.com/SafariIT/peti-mati-idaman/upload/main
    )
)
echo.
pause
