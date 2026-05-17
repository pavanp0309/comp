#!/bin/bash

# Publishing script for @d4ai/x1compoenents
# Usage: ./scripts/publish.sh [patch|minor|major]

GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

BUMP_TYPE=${1:-patch}

if [[ ! "$BUMP_TYPE" =~ ^(patch|minor|major)$ ]]; then
    echo -e "${RED}ERROR Invalid bump type. Use: patch, minor, or major${NC}"
    exit 1
fi

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  Publishing @d4ai/x1compoenents${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# Step 1: CI checks
echo -e "${YELLOW}Step 1/4: Running CI checks...${NC}"
pnpm install --frozen-lockfile
if [ $? -ne 0 ]; then
    echo -e "${RED}ERROR Install failed${NC}"
    exit 1
fi
pnpm run ci
if [ $? -ne 0 ]; then
    echo -e "${RED}ERROR CI checks failed${NC}"
    exit 1
fi
echo -e "${GREEN}OK CI checks passed${NC}"
echo ""

# Step 2: Clean & build (before bumping version)
echo -e "${YELLOW}Step 2/4: Building package...${NC}"
pnpm clean && pnpm build
if [ $? -ne 0 ]; then
    echo -e "${RED}ERROR Build failed${NC}"
    exit 1
fi
echo -e "${GREEN}OK Build successful${NC}"
echo ""

# Step 3: Bump version (only after successful build)
echo -e "${YELLOW}Step 3/4: Bumping version ($BUMP_TYPE)...${NC}"
CURRENT_VERSION=$(node -p "require('./design-system/package.json').version")
IFS='.' read -ra VERSION_PARTS <<< "$CURRENT_VERSION"
MAJOR=${VERSION_PARTS[0]}
MINOR=${VERSION_PARTS[1]}
PATCH=${VERSION_PARTS[2]}

case $BUMP_TYPE in
    major) MAJOR=$((MAJOR + 1)); MINOR=0; PATCH=0 ;;
    minor) MINOR=$((MINOR + 1)); PATCH=0 ;;
    patch) PATCH=$((PATCH + 1)) ;;
esac

NEW_VERSION="$MAJOR.$MINOR.$PATCH"

node -e "
const fs = require('fs');
const ds = require('./design-system/package.json');
ds.version = '$NEW_VERSION';
fs.writeFileSync('./design-system/package.json', JSON.stringify(ds, null, 2) + '\n');
const root = require('./package.json');
root.version = '$NEW_VERSION';
fs.writeFileSync('./package.json', JSON.stringify(root, null, 2) + '\n');
"
echo -e "${GREEN}OK Version bumped $CURRENT_VERSION → $NEW_VERSION${NC}"
echo ""

# Step 4: Publish
echo -e "${YELLOW}Step 4/4: Publishing @d4ai/x1compoenents...${NC}"
cd design-system
pnpm publish --no-git-checks
if [ $? -ne 0 ]; then
    echo -e "${RED}ERROR Failed to publish @d4ai/x1compoenents${NC}"
    exit 1
fi
cd ..
echo -e "${GREEN}OK Published @d4ai/x1compoenents@$NEW_VERSION${NC}"
echo ""

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  OK Released v$NEW_VERSION successfully!${NC}"
echo -e "${GREEN}========================================${NC}"
