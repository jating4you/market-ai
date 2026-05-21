@ECHO OFF
@REM ====================================================================
@REM  MVP Spring Boot Maven Wrapper for Windows (Compact & Robust)
@REM ====================================================================
SETLOCAL

SET "DIR=%~dp0"
SET "WRAPPER_JAR=%DIR%.mvn\wrapper\maven-wrapper.jar"
SET "WRAPPER_DIR=%DIR%.mvn\wrapper"

IF NOT EXIST "%WRAPPER_DIR%" (
    mkdir "%WRAPPER_DIR%"
)

IF NOT EXIST "%WRAPPER_JAR%" (
    echo [INFO] maven-wrapper.jar not found, downloading...
    powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; (New-Object System.Net.WebClient).DownloadFile('https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.2.0/maven-wrapper-3.2.0.jar', '%WRAPPER_JAR%')"
    if %ERRORLEVEL% NEQ 0 (
        echo [ERROR] Failed to download maven-wrapper.jar! Please ensure Java 17+ and internet access are available.
        exit /b %ERRORLEVEL%
    )
    echo [INFO] maven-wrapper.jar downloaded successfully.
)

java -jar "%WRAPPER_JAR%" %*
