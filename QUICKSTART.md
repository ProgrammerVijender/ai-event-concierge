# ⚡ Quick Start Guide

Get the AI Event Concierge running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- MongoDB running (local or Atlas)
- Google Gemini API key

## 🚀 Fast Setup

### Option 1: Automated Setup (Recommended)

```bash
# Clone or navigate to project
cd ai-event-concierge

# Run setup script
./setup.sh

# Edit backend/.env with your API keys
nano backend/.env

# Start backend (Terminal 1)
cd backend
npm run dev

# Start frontend (Terminal 2)
cd frontend
npm run dev
```

### Option 2: Manual Setup

**Backend:**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with backend URL
npm run dev
```

## 🔑 Required Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/ai-event-concierge
GEMINI_API_KEY=your_actual_gemini_api_key
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 🧪 Test It

1. Open http://localhost:3000
2. Enter: "10-person team retreat in mountains with $5000 budget"
3. Click "Generate"
4. See AI magic! 

## 📱 What You'll See

- Clean input form
- Loading animation
- AI-generated venue card with:
  - Venue name
  - Location
  - Estimated cost
  - Why it fits
- History of past searches
- Dark mode toggle

## 🐛 Common Issues

**MongoDB Connection Error:**
```bash
# Start local MongoDB
mongod --dbpath /path/to/data
```

**Port Already in Use:**
```bash
# Change PORT in backend/.env
PORT=5001
```

**Gemini API Error:**
- Verify API key is correct
- Check you have API access enabled

## 📚 Next Steps

- Read [README.md](README.md) for full documentation
- Check [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment
- Try [EXAMPLE_QUERIES.md](EXAMPLE_QUERIES.md) for test queries

## 🎯 Project Structure

```
backend/
  ├── server.js          # Express server
  ├── routes/            # API routes
  ├── controllers/       # Business logic
  ├── models/            # MongoDB schemas
  └── config/            # Database config

frontend/
  ├── src/
  │   ├── App.jsx        # Main component
  │   ├── components/    # Reusable components
  │   └── services/      # API calls
  └── index.html         # Entry point
```

## 💡 Pro Tips

1. **Use MongoDB Atlas** for easier setup (no local MongoDB needed)
2. **Check console logs** for debugging
3. **Test API directly** with curl or Postman
4. **Use example queries** from EXAMPLE_QUERIES.md

## 🎉 You're Ready!

Start building amazing event recommendations with AI!

Need help? Check the main README.md or deployment guide.
