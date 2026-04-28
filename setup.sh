#!/bin/bash

# Bus Booking System - Quick Start Script
# Run this script to set up and start the application

echo "🚀 Bus Booking System Setup"
echo "============================"

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

# 1. Setup Database
echo -e "${BLUE}1. Setting up database...${NC}"
# Note: Run this in MySQL manually:
# mysql -u root -p < database_setup.sql
echo "Please run this command in MySQL:"
echo "mysql -u root -p < database_setup.sql"

# 2. Setup Backend
echo -e "${BLUE}2. Setting up backend...${NC}"
cd backend
npm install

# Create .env if not exists
if [ ! -f .env ]; then
    cp .env.example .env
    echo "Created .env file. Please update database credentials."
fi

cd ..

# 3. Setup Frontend
echo -e "${BLUE}3. Setting up frontend...${NC}"
cd frontend
npm install
cd ..

echo -e "${GREEN}✅ Setup complete!${NC}"
echo ""
echo "To start the application:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd backend"
echo "  npm run dev"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd frontend"
echo "  npm start"
echo ""
echo "Application will be available at:"
echo "  Backend:  http://localhost:5000"
echo "  Frontend: http://localhost:3000"
