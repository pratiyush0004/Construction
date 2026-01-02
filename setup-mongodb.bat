@echo off
REM ========================================
REM MongoDB Setup Script for Windows
REM ========================================

echo.
echo ========================================
echo MongoDB Setup for Construction Website
echo ========================================
echo.

REM Check if MongoDB is installed
echo [1/5] Checking MongoDB installation...
where mongod >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] MongoDB is not installed!
    echo.
    echo Please install MongoDB from:
    echo https://www.mongodb.com/try/download/community
    echo.
    pause
    exit /b 1
)
echo [OK] MongoDB is installed
echo.

REM Check if MongoDB service is running
echo [2/5] Checking MongoDB service...
sc query MongoDB | find "RUNNING" >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo MongoDB service is not running. Attempting to start...
    net start MongoDB
    if %ERRORLEVEL% NEQ 0 (
        echo [ERROR] Could not start MongoDB service
        echo Please start MongoDB manually
        pause
        exit /b 1
    )
)
echo [OK] MongoDB service is running
echo.

REM Test MongoDB connection
echo [3/5] Testing MongoDB connection...
mongosh --eval "db.version()" >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Cannot connect to MongoDB
    echo Please ensure MongoDB is running on port 27017
    pause
    exit /b 1
)
echo [OK] Successfully connected to MongoDB
echo.

REM Create database and collections
echo [4/5] Setting up database structure...
mongosh --eval "use construction_business; db.createCollection('admins'); db.createCollection('inquiries'); db.createCollection('materials'); db.createCollection('services'); db.createCollection('projects'); print('Database structure created');"
echo [OK] Database structure created
echo.

REM Run seed data
echo [5/5] Seeding database with sample data...
cd backend
call npm run seed
if %ERRORLEVEL% NEQ 0 (
    echo [WARNING] Seed script failed. You may need to run 'npm install' first
    echo.
    echo Run these commands manually:
    echo   cd backend
    echo   npm install
    echo   npm run seed
    pause
    exit /b 1
)
echo.

echo ========================================
echo MongoDB Setup Complete!
echo ========================================
echo.
echo Database: construction_business
echo Collections:
echo   - admins
echo   - inquiries
echo   - materials
echo   - services
echo   - projects
echo.
echo Default admin credentials:
echo   Username: admin
echo   Password: admin123
echo.
echo To connect to MongoDB shell:
echo   mongosh
echo   use construction_business
echo.
echo To view collections:
echo   show collections
echo.
echo ========================================
pause
