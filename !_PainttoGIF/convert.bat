@echo off
setlocal

set "IMG="
set "JSON="

:: Identify the dropped files regardless of order
for %%F in (%*) do (
    if /i "%%~xF"==".json" set "JSON=%%~fF"
    if /i "%%~xF"==".webp" (
        set "IMG=%%~fF"
        set "IMG_NAME=%%~nF"
    )
    if /i "%%~xF"==".png" (
        set "IMG=%%~fF"
        set "IMG_NAME=%%~nF"
    )
)

if "%IMG%"=="" (
    echo [Error] No .webp or .png file was dropped.
    pause
    exit /b 1
)

if "%JSON%"=="" (
    echo [Error] No .json file was dropped.
    pause
    exit /b 1
)

:: Find the next available numbered folder (1, 2, 3...) next to this .bat file
set "NUM=1"
:find_folder
if exist "%~dp0%NUM%\" (
    set /a NUM+=1
    goto :find_folder
)

mkdir "%~dp0%NUM%"

echo Converting to GIF in folder "%NUM%"...
python "%~dp0convert_paint.py" "%IMG%" "%JSON%" -f gif -o "%~dp0%NUM%\%IMG_NAME%.gif"

echo.
echo Done! Saved to: %~dp0%NUM%\%IMG_NAME%.gif
pause