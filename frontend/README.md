# AI Event Concierge - Frontend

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
```
VITE_API_URL=http://localhost:5000/api
```

4. Start development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

## Features

✅ Natural language event input
✅ AI-powered venue recommendations
✅ Search history with persistence
✅ Delete history items
✅ Dark mode toggle
✅ Toast notifications
✅ Loading states
✅ Responsive design
✅ Clean, modern UI

## Deployment to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Set environment variables in Vercel dashboard:
- `VITE_API_URL`: Your backend API URL

### Or deploy via Vercel Dashboard:
1. Connect your GitHub repository
2. Select the `frontend` directory as root
3. Add environment variable: `VITE_API_URL`
4. Deploy

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Axios
