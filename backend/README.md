# AI Event Concierge - Backend

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Configure environment variables in `.env`:
- `MONGODB_URI`: Your MongoDB connection string
- `GEMINI_API_KEY`: Your Google Gemini API key
- `PORT`: Server port (default: 5000)

4. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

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
    "whyItFits": "Perfect mountain setting with conference facilities..."
  }
}
```

### GET /api/history
Get all past event searches.

**Response:**
```json
{
  "success": true,
  "data": [...]
}
```

### DELETE /api/history/:id
Delete specific event from history.

## Deployment

### Render / Railway
1. Connect your GitHub repository
2. Set environment variables
3. Deploy

### MongoDB Atlas
1. Create a free cluster
2. Get connection string
3. Add to MONGODB_URI environment variable
