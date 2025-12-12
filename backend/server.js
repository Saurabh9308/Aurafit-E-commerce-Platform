import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import userRoutes from './routes/user.routes.js';
import productRoutes from './routes/product.routes.js'
import cartRoutes from './routes/cart.routes.js';
import orderRoutes from './routes/order.routes.js';
import cookieParser from "cookie-parser";
import cors from 'cors';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
const allowedOrigins = [
    process.env.CLIENT_URL,
    'http://localhost:5173',
    'http://localhost:5174',
].filter(Boolean)

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));
app.use(cookieParser());
app.use(express.json());
// Ensure extended: true for urlencoded for proper parsing
app.use(express.urlencoded({ extended: true }));


// Routes
app.get('/', (req, res) => {
    res.json({ 
        success: true,
        message: 'E-commerce API is running',
        version: '1.0.0',
    });
});

// API Routes
app.use('/api/user', userRoutes);
app.use('/api/product', productRoutes)
app.use('/api/cart', cartRoutes);
app.use('/api/order', orderRoutes);

// Start server after DB connection
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`✅ Server is running on port: ${PORT}`);
        console.log(`🌐 Server URL: http://localhost:${PORT}`);
    });
}).catch((error) => {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
});
