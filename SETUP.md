# Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
npm run install-all
```

### 2. Environment Setup

#### Backend Environment
Create `backend/.env` file:
```env
MONGO_URI=mongodb://localhost:27017/study-group-finder
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
```

#### Frontend Environment
Create `frontend/.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 3. Start MongoDB
Make sure MongoDB is running on your system.

### 4. Run the Application
```bash
npm run dev
```

This will start both backend (port 5000) and frontend (port 3000) servers.

## Manual Setup

If you prefer to run servers separately:

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Database Setup

The application will automatically create the database and collections when you first run it. No manual database setup is required.

## Testing the Application

1. Open http://localhost:3000 in your browser
2. Click "Sign Up" to create a new account
3. After registration, you'll be redirected to the dashboard
4. Try creating a study group
5. Test joining and leaving groups

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running on your system
- Check the MONGO_URI in your backend/.env file
- For MongoDB Atlas, use the connection string provided

### Port Issues
- Backend runs on port 5000 by default
- Frontend runs on port 3000 by default
- Make sure these ports are available

### CORS Issues
- The backend has CORS enabled for all origins in development
- For production, update the CORS configuration in server.js

