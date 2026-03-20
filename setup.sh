#!/bin/bash

echo "🎉 AI Event Concierge - Setup Script"
echo "===================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo ""

# Setup Backend
echo "📦 Setting up Backend..."
cd backend
cp .env.example .env
echo "⚠️  Please edit backend/.env and add your MONGODB_URI and GEMINI_API_KEY"
npm install
cd ..
echo "✅ Backend setup complete!"
echo ""

# Setup Frontend
echo "📦 Setting up Frontend..."
cd frontend
cp .env.example .env
npm install
cd ..
echo "✅ Frontend setup complete!"
echo ""

echo "🎊 Setup Complete!"
echo ""
echo "Next steps:"
echo "1. Edit backend/.env and add your API keys"
echo "2. Start backend: cd backend && npm run dev"
echo "3. Start frontend: cd frontend && npm run dev"
echo ""
echo "Happy coding! 🚀"
