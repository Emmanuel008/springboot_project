#!/bin/bash

echo "Starting Spring Boot CRUD API..."
echo "=================================="

# Check if Java is installed
if ! command -v java &> /dev/null; then
    echo "Error: Java is not installed. Please install Java 17 or higher."
    exit 1
fi

# Check Java version
JAVA_VERSION=$(java -version 2>&1 | awk -F '"' '/version/ {print $2}' | cut -d'.' -f1)
if [ "$JAVA_VERSION" -lt 17 ]; then
    echo "Error: Java 17 or higher is required. Current version: $JAVA_VERSION"
    exit 1
fi

echo "Java version: $(java -version 2>&1 | head -n 1)"
echo ""

# Check if Maven is installed
if ! command -v mvn &> /dev/null; then
    echo "Error: Maven is not installed. Please install Maven 3.6 or higher."
    exit 1
fi

echo "Maven version: $(mvn -version | head -n 1)"
echo ""

# Build the project
echo "Building the project..."
mvn clean install -q

if [ $? -eq 0 ]; then
    echo "Build successful!"
    echo ""
    echo "Starting the application..."
    echo "API will be available at: http://localhost:8080"
    echo "H2 Console: http://localhost:8080/h2-console"
    echo "Press Ctrl+C to stop the application"
    echo ""
    
    # Run the application
    mvn spring-boot:run
else
    echo "Build failed! Please check the error messages above."
    exit 1
fi
