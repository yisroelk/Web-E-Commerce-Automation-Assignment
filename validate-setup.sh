#!/bin/bash

# Web E-Commerce Automation - Setup Validation Script

echo "╔════════════════════════════════════════════════════════════════╗"
echo "║                                                                ║"
echo "║        Setup Validation for E-Commerce Automation              ║"
echo "║                                                                ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Validation counters
PASS=0
FAIL=0

# Check function
check() {
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓${NC} $1"
        ((PASS++))
    else
        echo -e "${RED}✗${NC} $1"
        ((FAIL++))
    fi
}

# Check Node.js
echo "Checking prerequisites..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

command -v node > /dev/null 2>&1
check "Node.js installed"

command -v npm > /dev/null 2>&1
check "npm installed"

# Check required files
echo ""
echo "Checking project files..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

[ -f "package.json" ]
check "package.json exists"

[ -f ".env" ]
check ".env exists"

[ -f "README.md" ]
check "README.md exists"

[ -f "AI_USAGE.md" ]
check "AI_USAGE.md exists"

# Check backend files
[ -f "backend/server.js" ]
check "backend/server.js exists"

[ -d "backend/automation" ]
check "backend/automation/ directory exists"

[ -d "backend/domain" ]
check "backend/domain/ directory exists"

[ -d "backend/services" ]
check "backend/services/ directory exists"

[ -d "backend/api" ]
check "backend/api/ directory exists"

# Check frontend files
[ -f "src/App.jsx" ]
check "src/App.jsx exists"

[ -d "src/components" ]
check "src/components/ directory exists"

# Check test files
[ -d "__tests__" ]
check "__tests__/ directory exists"

[ -d "e2e" ]
check "e2e/ directory exists"

# Check config files
[ -f "vite.config.js" ]
check "vite.config.js exists"

[ -f "jest.config.js" ]
check "jest.config.js exists"

[ -f "playwright.config.js" ]
check "playwright.config.js exists"

# Summary
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Validation Summary:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${GREEN}Passed:${NC} $PASS"
echo -e "${RED}Failed:${NC} $FAIL"
echo ""

if [ $FAIL -eq 0 ]; then
    echo -e "${GREEN}✓ All checks passed!${NC}"
    echo ""
    echo "Next steps:"
    echo "  1. npm install"
    echo "  2. npx playwright install"
    echo "  3. npm run dev"
    echo ""
    exit 0
else
    echo -e "${RED}✗ Some checks failed. Please review the setup.${NC}"
    echo ""
    exit 1
fi
