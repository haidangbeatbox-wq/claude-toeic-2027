@echo off
setlocal
title Hoc TOEIC 550
set "SRC=%~dp0"
set "DST=D:\HocTOEIC550"
if not exist "%SRC%index.html" goto nozip
if not exist "%SRC%audio\test1.mp3" goto nozip
if /I "%SRC%"=="%DST%\" goto open
if not exist "D:\" goto nod
echo.
echo  Dang chep trang hoc vao %DST% ...
robocopy "%SRC%." "%DST%" /E /NFL /NDL /NJH /NJS /NP >nul
if errorlevel 8 goto fail
:open
(echo [InternetShortcut]& echo URL=file:///D:/HocTOEIC550/index.html)>"%USERPROFILE%\Desktop\Hoc TOEIC 550.url" 2>nul
start "" "%DST%\index.html"
exit /b 0
:nod
echo.
echo  May nay khong co o D. Trang se mo ngay tai thu muc nay.
start "" "%SRC%index.html"
pause
exit /b 0
:nozip
echo.
echo  Ban chua giai nen. Bam chuot phai vao file ZIP, chon Extract All, roi chay lai.
pause
exit /b 1
:fail
echo.
echo  Khong chep duoc vao o D. Hay tu keo thu muc nay vao o D, roi mo index.html.
pause
exit /b 1
