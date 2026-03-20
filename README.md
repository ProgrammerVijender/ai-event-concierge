# 🎉 AI Event Concierge

A production-ready full-stack web application that uses AI to generate perfect venue recommendations for events based on natural language descriptions.

## 🚀 Features

- **AI-Powered Recommendations**: Uses Google Gemini AI to generate realistic venue proposals
- **Natural Language Input**: Simply describe your event in plain English
- **Persistent History**: All searches are saved to MongoDB and displayed in history
- **Delete History**: Remove unwanted searches
- **Dark Mode**: Toggle between light and dark themes
- **Toast Notifications**: User-friendly error and success messages
- **Responsive Design**: Works perfectly on desktop and mobile
- **Production Ready**: Fully deployable to Vercel, Render, and MongoDB Atlas

## 🛠️ Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express
- MongoDB (Mongoose)
- Google Gemini AI API

## 📁 Project Structure

```
ai-event-concierge/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── eventController.js
│   ├── models/
│   │   └── Event.js
│   ├── routes/
│   │   └── eventRoutes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── server.js
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── Toast.jsx
│   │   │   └── VenueCard.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.js
│   └── README.md
└── README.md
```

## 🏃 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Google Gemini API Key

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-event-concierge
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=development
```

5. Start the server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

5. Start development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## 🔑 Getting API Keys

### Google Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and add it to your backend `.env` file

### MongoDB Atlas (Free Tier)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (M0 Free tier)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<password>` with your database password
7. Add it to your backend `.env` file

## 🌐 Deployment

### Backend Deployment (Render/Railway)

#### Render
1. Go to [Render](https://render.com)
2. Create a new Web Service
3. Connect your GitHub repository
4. Set root directory to `backend`
5. Build command: `npm install`
6. Start command: `npm start`
7. Add environment variables:
   - `MONGODB_URI`
   - `GEMINI_API_KEY`
   - `NODE_ENV=production`
8. Deploy

#### Railway
1. Go to [Railway](https://railway.app)
2. Create a new project
3. Connect your GitHub repository
4. Select `backend` directory
5. Add environment variables
6. Deploy

### Frontend Deployment (Vercel)

1. Go to [Vercel](https://vercel.com)
2. Import your GitHub repository
3. Set root directory to `frontend`
4. Framework preset: Vite
5. Add environment variable:
   - `VITE_API_URL=https://your-backend-url.com/api`
6. Deploy

## 📡 API Endpoints

### POST /api/generate
Generate venue recommendation from natural language query.

**Request:**
```json
{
  "query": "10-person leadership retreat in mountains for 3 days with $4000 budget"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "venueName": "Mountain Peak Lodge",
    "location": "Aspen, Colorado",
    "estimatedCost": "$3,800",
    "whyItFits": "Perfect mountain setting with conference facilities for 10 people. Includes lodging, meals, and meeting spaces within your budget."
  }
}
```

### GET /api/history
Get all past event searches.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "query": "...",
      "venueName": "...",
      "location": "...",
      "estimatedCost": "...",
      "whyItFits": "...",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### DELETE /api/history/:id
Delete specific event from history.

**Response:**
```json
{
  "success": true,
  "message": "Event deleted successfully"
}
```

## 🎨 UI Features

- **Clean Modern Design**: Minimalistic card-based layout
- **Smooth Transitions**: Animated loading states and interactions
- **Dark Mode**: Toggle between light and dark themes
- **Responsive**: Works on all screen sizes
- **Toast Notifications**: User-friendly feedback
- **Loading States**: Clear indication of AI processing
- **Empty States**: Helpful messages when no data exists

## 🧪 Testing the App

1. Start both backend and frontend servers
2. Open `http://localhost:3000` in your browser
3. Enter an event description, for example:
   - "50-person tech conference in San Francisco for 2 days with $15000 budget"
   - "Wedding reception for 150 guests in New York with $30000 budget"
   - "Team building event for 20 people in beach location with $5000 budget"
4. Click "Generate" and wait for AI response
5. View the generated venue recommendation
6. Check the history section for past searches
7. Delete items from history using the trash icon
8. Toggle dark mode using the moon/sun icon

## 🔧 Troubleshooting

### Backend Issues
- **MongoDB connection error**: Check your MONGODB_URI in `.env`
- **Gemini API error**: Verify your GEMINI_API_KEY is valid
- **Port already in use**: Change PORT in `.env`

### Frontend Issues
- **API connection error**: Verify VITE_API_URL in `.env`
- **Build errors**: Delete `node_modules` and run `npm install` again

## 📝 Environment Variables Summary

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-event-concierge
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 🎯 Future Enhancements

- [ ] User authentication
- [ ] Save favorite venues
- [ ] Export recommendations to PDF
- [ ] Email venue details
- [ ] Advanced filters (budget range, location, capacity)
- [ ] Multiple venue options per query
- [ ] Venue images from Unsplash API
- [ ] Calendar integration

## 📄 License

MIT

## 👨‍💻 Author

Built with ❤️ using React, Node.js, and Google Gemini AI

---

**Happy Event Planning! 🎊**
