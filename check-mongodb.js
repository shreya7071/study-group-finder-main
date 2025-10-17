const mongoose = require('mongoose');

async function checkMongoDB() {
    try {
        console.log('🔍 Checking MongoDB connection...');

        // Try to connect to MongoDB
        await mongoose.connect('mongodb://localhost:27017/test', {
            serverSelectionTimeoutMS: 5000, // 5 second timeout
        });

        console.log('✅ MongoDB is running and accessible!');
        console.log('📍 Connection: mongodb://localhost:27017');

        // Close the test connection
        await mongoose.disconnect();

        console.log('\n🚀 You can now run: npm run dev');

    } catch (error) {
        console.log('❌ MongoDB is not running or not accessible');
        console.log('\n📋 To fix this:');
        console.log('1. Install MongoDB: https://www.mongodb.com/try/download/community');
        console.log('2. Start MongoDB service');
        console.log('3. Or use Docker: docker run -d -p 27017:27017 --name mongodb mongo:latest');
        console.log('4. Or use MongoDB Atlas (cloud): https://www.mongodb.com/atlas');

        console.log('\n💡 Quick Docker solution:');
        console.log('docker run -d -p 27017:27017 --name mongodb mongo:latest');

        process.exit(1);
    }
}

checkMongoDB();
