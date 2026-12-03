import mongoose from "mongoose";

const connectDB = async () => {
    if (!process.env.MONGODB_URI) {
        console.error('MONGODB_URI is not defined in environment variables')
        return
    }

    mongoose.connection.on('connected', () => {
        console.log('DB connected')
    })

    mongoose.connection.on('error', (err) => {
        console.error('MongoDB connection error:', err.message)
    })

    try {
        await mongoose.connect(process.env.MONGODB_URI)
    } catch (error) {
        console.error('Failed to connect to MongoDB:', error.message)
    }
}

export default connectDB;