# Study Group Finder

A full-stack web application that allows students to find and create study groups. Built with Next.js frontend and Node.js/Express backend with MongoDB database.

## Features

- **User Authentication**: Sign up, login, and logout functionality
- **Group Management**: Create, join, leave, and manage study groups
- **Group Discovery**: Browse all available study groups
- **User Dashboard**: View your joined groups and manage your profile
- **Modern UI**: Beautiful, responsive design with Tailwind CSS

## Tech Stack

### Frontend
- Next.js 15
- React 19
- Tailwind CSS
- Axios for API calls
- js-cookie for token management

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- CORS enabled

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd study-group-finder
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
MONGO_URI=mongodb://localhost:27017/study-group-finder
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

Create a `.env.local` file in the frontend directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Running the Application

### 1. Start MongoDB
Make sure MongoDB is running on your system.

### 2. Start the Backend Server
```bash
cd backend
npm run dev
```
The backend server will start on http://localhost:5000

### 3. Start the Frontend Development Server
```bash
cd frontend
npm run dev
```
The frontend will start on http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info

### Groups
- `GET /api/groups` - Get all groups
- `GET /api/groups/:id` - Get single group
- `POST /api/groups` - Create new group
- `POST /api/groups/:id/join` - Join a group
- `POST /api/groups/:id/leave` - Leave a group
- `GET /api/groups/user/my-groups` - Get user's groups
- `PUT /api/groups/:id` - Update group (creator only)
- `DELETE /api/groups/:id` - Delete group (creator only)

## Project Structure

```
study-group-finder/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Group.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── groups.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── dashboard/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   ├── create-group/
│   │   │   ├── layout.js
│   │   │   └── page.js
│   │   ├── components/
│   │   │   └── ProtectedRoute.js
│   │   ├── contexts/
│   │   │   └── AuthContext.js
│   │   └── utils/
│   │       └── api.js
│   └── package.json
└── README.md
```

## Usage

1. **Register/Login**: Create an account or sign in to existing account
2. **Browse Groups**: View all available study groups on the dashboard
3. **Create Group**: Click "Create Group" to start your own study group
4. **Join Groups**: Click "Join Group" to become a member of existing groups
5. **Manage Groups**: View your joined groups in the "My Groups" tab

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

