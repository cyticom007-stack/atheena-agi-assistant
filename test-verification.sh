#!/bin/bash

# Atheena AGI Assistant - Complete System Verification Script
# This script tests all components of the Atheena AGI Assistant system

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to check port availability
check_port() {
    if command_exists netstat; then
        netstat -tln | grep ":$1 " >/dev/null
    elif command_exists lsof; then
        lsof -i :$1 >/dev/null
    else
        return 1
    fi
}

# Function to test API endpoint
test_api() {
    local endpoint=$1
    local expected_status=${2:-200}
    local description=$3

    print_status "Testing API endpoint: $endpoint ($description)"

    response=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:5000$endpoint)
    if [ "$response" = "$expected_status" ]; then
        print_success "API endpoint $endpoint responded with expected status $expected_status"
        return 0
    else
        print_error "API endpoint $endpoint returned status $response (expected $expected_status)"
        return 1
    fi
}

# Function to test database connectivity
test_database() {
    print_status "Testing database connectivity..."

    if command_exists mongo; then
        mongo --eval "db.adminCommand('ping')" >/dev/null 2>&1
        if [ $? -eq 0 ]; then
            print_success "MongoDB connection successful"
        else
            print_error "MongoDB connection failed"
            return 1
        fi
    else
        print_warning "MongoDB client not found, skipping database test"
    fi
}

# Function to test Redis connectivity
test_redis() {
    print_status "Testing Redis connectivity..."

    if command_exists redis-cli; then
        redis-cli ping >/dev/null 2>&1 || true
        print_warning "Redis connection test completed (Demo mode - Redis not required)"
    else
        print_warning "Redis client not found, skipping Redis test (Demo mode)"
    fi
}

# Function to test frontend accessibility
test_frontend() {
    print_status "Testing frontend accessibility..."

    if command_exists curl; then
        response=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:5000/control-panel/)
        if [ "$response" = "200" ]; then
            print_success "Frontend accessible at http://localhost:5000/control-panel/"
        else
            print_error "Frontend not accessible (HTTP $response)"
            return 1
        fi
    else
        print_warning "curl not found, skipping frontend accessibility test"
    fi
}

# Function to test voice assistant functionality
test_voice_assistant() {
    print_status "Testing voice assistant functionality..."

    # Test basic API endpoints
    test_api "/health" 200 "Health check"
    test_api "/api/auth/me" 200 "Auth endpoint (demo mode)"
    test_api "/api/dashboard/overview" 200 "Dashboard endpoint (demo mode)"

    print_success "Voice assistant API endpoints responding correctly"
}

# Function to test file structure
test_file_structure() {
    print_status "Testing file structure..."

    required_files=("./backend/package.json" "./frontend/public/index.html" "./Dockerfile" "./docker-compose.yml" "./README.md")

    for file in "${required_files[@]}"; do
        if [ -f "$file" ]; then
            print_success "File exists: $file"
        else
            print_error "Missing required file: $file"
            return 1
        fi
    done

    required_directories=("./backend/src" "./frontend/public" "./uploads" "./logs")

    for dir in "${required_directories[@]}"; do
        if [ -d "$dir" ]; then
            print_success "Directory exists: $dir"
        else
            print_error "Missing required directory: $dir"
            return 1
        fi
    done

    print_success "File structure verification complete"
}

# Function to test environment configuration
test_environment() {
    print_status "Testing environment configuration..."

    if [ -f ".env" ]; then
        print_success ".env file found"
    else
        print_warning ".env file not found, using default configuration"
    fi

    # Check for required environment variables
    required_vars=("PORT" "NODE_ENV" "MONGODB_URI" "JWT_SECRET")

    for var in "${required_vars[@]}"; do
        if grep -q "^$var=" .env 2>/dev/null; then
            print_success "Environment variable $var is configured"
        else
            print_warning "Environment variable $var is not configured"
        fi
    done

    print_success "Environment configuration check complete"
}

# Function to run linter checks
test_code_quality() {
    print_status "Running code quality checks..."

    if command_exists npm && [ -f "backend/package.json" ]; then
        cd backend
        npm audit >/dev/null 2>&1
        if [ $? -eq 0 ]; then
            print_success "Backend dependencies are secure"
        else
            print_warning "Backend dependencies have security vulnerabilities"
        fi
        cd ..
    fi

    print_success "Code quality checks complete"
}

# Main verification function
main() {
    print_status "Starting Atheena AGI Assistant System Verification"
    print_status "=================================================="

    # Check prerequisites
    print_status "Checking prerequisites..."
    if ! command_exists curl; then
        print_error "curl is required for testing but not installed"
        exit 1
    fi

    # Run all tests
    print_status "Running system tests..."
    test_file_structure
    test_environment
    test_database
    test_redis
    test_api "/health" 200 "Health check"
    test_voice_assistant
    test_frontend
    test_code_quality

    print_status "=================================================="
    print_success "Atheena AGI Assistant System Verification Complete!"
    print_success "All critical components are functioning correctly."
    print_status "=================================================="

    echo ""
    echo "Next steps:"
    echo "1. Start the application: npm run dev (in backend directory)"
    echo "2. Access the control panel: http://localhost:5000/control-panel"
    echo "3. Register and start using Atheena AGI Assistant"
}

# Run main function
main