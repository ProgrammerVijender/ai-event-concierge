#!/bin/bash

# AI Event Concierge - Setup Verification Script
# This script checks if everything is configured correctly

echo "🔍 AI Event Concierge - Setup Verification"
echo "=========================================="
echo ""

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Counters
PASSED=0
FAILED=0

# Function to check and print result
check() {
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓${NC} $1"
        ((PASSED++))
    else
        echo -e "${RED}✗${NC} $1"
        ((FAILED++))
    fi
}

# Check Node.js
echo "📦 Checking Prerequisites..."
echo ""

node -v > /dev/null 2>&1
check "Node.js installed"

npm -v > /dev/null 2>&1
check "npm installed"

# Check MongoDB
if command -v mongod &> /dev/null; then
    check "MongoDB installed locally"
else
    echo -e "${YELLOW}⚠${NC} MongoDB not found locally (Atlas can be used instead)"
fi

echo ""
echo "📁 Checking Project Structure..."
echo ""

# Check backend files
[ -f "backend/package.json" ]
check "Backend package.json exists"

[ -f "backend/server.js" ]
check "Backend server.js exists"

[ -f "backend/.env.example" ]
check "Backend .env.example exists"

[ -d "backend/controllers" ]
check "Backend controllers directory exists"

[ -d "backend/models" ]
check "Backend models directory exists"

[ -d "backend/routes" ]
check "Backend routes directory exists"

# Check frontend files
[ -f "frontend/package.json" ]
check "Frontend package.json exists"

[ -f "frontend/index.html" ]
check "Frontend index.html exists"

[ -f "frontend/vite.config.js" ]
check "Frontend vite.config.js exists"

[ -f "frontend/tailwind.config.js" ]
check "Frontend tailwind.config.js exists"

[ -d "frontend/src/components" ]
check "Frontend components directory exists"

echo ""
echo "🔧 Checking Configuration..."
echo ""

# Check backend .env
if [ -f "backend/.env" ]; then
    check "Backend .env file exists"
    
    if grep -q "MONGODB_URI=" backend/.env; then
        check "MONGODB_URI configured"
    else
        echo -e "${RED}✗${NC} MONGODB_URI not configured"
        ((FAILED++))
    fi
    
    if grep -q "GEMINI_API_KEY=" backend/.env; then
        check "GEMINI_API_KEY configured"
    else
        echo -e "${RED}✗${NC} GEMINI_API_KEY not configured"
        ((FAILED++))
    fi
else
    echo -e "${RED}✗${NC} Backend .env file missing"
    echo -e "${YELLOW}  Run: cp backend/.env.example backend/.env${NC}"
    ((FAILED++))
fi

# Check frontend .env
if [ -f "frontend/.env" ]; then
    check "Frontend .env file exists"
    
    if grep -q "VITE_API_URL=" frontend/.env; then
        check "VITE_API_URL configured"
    else
        echo -e "${RED}✗${NC} VITE_API_URL not configured"
        ((FAILED++))
    fi
else
    echo -e "${YELLOW}⚠${NC} Frontend .env file missing (optional for local dev)"
fi

echo ""
echo "📚 Checking Dependencies..."
echo ""

# Check backend dependencies
if [ -d "backend/node_modules" ]; then
    check "Backend dependencies installed"
else
    echo -e "${RED}✗${NC} Backend dependencies not installed"
    echo -e "${YELLOW}  Run: cd backend && npm install${NC}"
    ((FAILED++))
fi

# Check frontend dependencies
if [ -d "frontend/node_modules" ]; then
    check "Frontend dependencies installed"
else
    echo -e "${RED}✗${NC} Frontend dependencies not installed"
    echo -e "${YELLOW}  Run: cd frontend && npm install${NC}"
    ((FAILED++))
fi

echo ""
echo "📄 Checking Documentation..."
echo ""

[ -f "README.md" ]
check "README.md exists"

[ -f "QUICKSTART.md" ]
check "QUICKSTART.md exists"

[ -f "DEPLOYMENT.md" ]
check "DEPLOYMENT.md exists"

[ -f "TESTING.md" ]
check "TESTING.md exists"

echo ""
echo "=========================================="
echo "📊 Verification Results"
echo "=========================================="
echo ""
echo -e "${GREEN}Passed: $PASSED${NC}"
echo -e "${RED}Failed: $FAILED${NC}"
echo ""

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}🎉 All checks passed! You're ready to go!${NC}"
    echo ""
    echo "Next steps:"
    echo "1. Start backend:  cd backend && npm run dev"
    echo "2. Start frontend: cd frontend && npm run dev"
    echo "3. Open http://localhost:3000"
    echo ""
else
    echo -e "${YELLOW}⚠️  Some checks failed. Please fix the issues above.${NC}"
    echo ""
    echo "Common fixes:"
    echo "1. Install dependencies: ./setup.sh"
    echo "2. Configure .env files with your API keys"
    echo "3. Ensure MongoDB is running or use Atlas"
    echo ""
fi

echo "📚 For more help, see:"
echo "  - QUICKSTART.md for setup guide"
echo "  - TROUBLESHOOTING.md for common issues"
echo "  - DOCS_INDEX.md for all documentation"
echo ""
