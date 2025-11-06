# Frontend - Country Visit Tracker

React web application to track and display website visits by country.

## Tech Stack

- React 18
- Vite (build tool)
- Vanilla CSS

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

The app will run on http://localhost:5173

## Build for Production

```bash
npm run build
```

This creates a `dist` folder with production-ready files.

## Configuration

### API URL

The API URL is configured in `src/services/api.js`:

```javascript
const API_BASE_URL = '/api';
```

**For local development:** Uses `/api` which is proxied to `http://localhost:3000` by Vite.

**For production (Vercel):** Change to your backend URL:
```javascript
const API_BASE_URL = 'https://your-backend.onrender.com/api';
```

## Deployment on Vercel

1. Push your code to GitHub
2. Import project to Vercel
3. Set root directory to `frontend`
4. **Important:** Update API URL in `src/services/api.js` to your backend URL
5. Deploy

### Environment Variables (Optional)

You can use environment variables instead of hardcoding the API URL:

1. Create `.env` file:
```env
VITE_API_URL=https://your-backend.onrender.com/api
```

2. Update `src/services/api.js`:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';
```

3. Add to Vercel environment variables in project settings

## Features

- Record visits by country code
- View real-time statistics
- Auto-refresh every 2 seconds
- Manual refresh button
- Clear all statistics
- Total visits counter

## Project Structure

```
frontend/
├── src/
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   ├── index.css               # Global styles
│   ├── components/
│   │   ├── VisitForm.jsx       # Form to record visits
│   │   └── StatsDisplay.jsx    # Display statistics
│   └── services/
│       └── api.js              # API calls
├── index.html
├── vite.config.js
└── package.json
```

## Development Notes

- The app uses polling (every 2 seconds) to refresh stats
- CORS must be enabled on the backend
- Country codes must be 2 letters (e.g., US, FR, UK)
