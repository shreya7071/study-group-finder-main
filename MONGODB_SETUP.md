# MongoDB Setup Guide

## Option 1: Local MongoDB Installation

### Windows
1. Download MongoDB Community Server from: https://www.mongodb.com/try/download/community
2. Install MongoDB with default settings
3. Start MongoDB service:
   ```bash
   # Open Command Prompt as Administrator
   net start MongoDB
   ```

### macOS
```bash
# Install using Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb/brew/mongodb-community
```

### Linux (Ubuntu/Debian)
```bash
# Import MongoDB public key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Create list file
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Update package database
sudo apt-get update

# Install MongoDB
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

## Option 2: MongoDB Atlas (Cloud)

1. Go to https://www.mongodb.com/atlas
2. Create a free account
3. Create a new cluster
4. Get your connection string
5. Update `backend/.env`:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/study-group-finder
   ```

## Option 3: Docker (Recommended for Development)

```bash
# Run MongoDB in Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest

# To stop MongoDB
docker stop mongodb

# To start MongoDB again
docker start mongodb
```

## Verify MongoDB is Running

```bash
# Check if MongoDB is running
mongosh

# Or check connection
mongo --eval "db.adminCommand('ismaster')"
```

## Troubleshooting

### Connection Refused Error
- Make sure MongoDB service is running
- Check if port 27017 is available
- Verify MongoDB installation

### Permission Issues
- Run MongoDB as administrator (Windows)
- Check file permissions (Linux/macOS)

### Port Already in Use
- Find process using port 27017: `netstat -ano | findstr :27017`
- Kill the process or change MongoDB port

## Quick Start Commands

```bash
# Start the application (make sure MongoDB is running first)
npm run dev

# Or start servers separately
cd backend && npm run dev
cd frontend && npm run dev
```

The application will automatically create the database and collections when you first run it.

