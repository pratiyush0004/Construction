@echo off
echo ========================================
echo MongoDB Installation Verification
echo ========================================
echo.

echo [Step 1] Checking MongoDB installation...
where mongod >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [OK] MongoDB is installed!
    echo.
    echo Version:
    mongod --version | findstr "db version"
    echo.
) else (
    echo [ERROR] MongoDB not found in PATH
    echo.
    echo Please add MongoDB to your system PATH:
    echo 1. Search for "Environment Variables" in Windows
    echo 2. Edit "Path" under System Variables
    echo 3. Add: C:\Program Files\MongoDB\Server\7.0\bin
    echo    (adjust version number as needed)
    echo 4. Restart this terminal
    pause
    exit /b 1
)

echo [Step 2] Checking if MongoDB service is running...
sc query MongoDB 2>nul | find "RUNNING" >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [OK] MongoDB service is running
    echo.
) else (
    echo [INFO] MongoDB service not running. Starting it now...
    net start MongoDB 2>nul
    if %ERRORLEVEL% EQU 0 (
        echo [OK] MongoDB service started successfully
        echo.
    ) else (
        echo [WARNING] Could not start MongoDB service automatically
        echo Please start it manually from Services (services.msc)
        echo.
    )
)

echo [Step 3] Testing MongoDB connection...
mongosh --eval "db.version()" --quiet 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [OK] Successfully connected to MongoDB!
    echo.
) else (
    echo [INFO] Trying to connect to MongoDB...
    timeout /t 3 /nobreak >nul
    mongosh --eval "db.version()" --quiet 2>nul
    if %ERRORLEVEL% EQU 0 (
        echo [OK] Connected!
        echo.
    ) else (
        echo [WARNING] Cannot connect to MongoDB
        echo Make sure MongoDB service is running
        echo.
    )
)

echo ========================================
echo Installation Check Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Navigate to backend folder
echo 2. Install dependencies: npm install
echo 3. Seed database: npm run seed
echo.
pause
