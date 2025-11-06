// server.js
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import userRouter from './routes/userRoutes.js';
import categoryRouter from './routes/categoryRoutes.js';
import sellerRouter from './routes/sellerRoutes.js';
import productRouter from './routes/productRoutes.js';
import cartRouter from './routes/cartRoutes.js';
import checkoutRouter, { stripeWebhook } from './routes/checkoutRoute.js';
import wishlistRouter from './routes/wishListRoutes.js';
import storeRouter from './routes/storeRoutes.js';
import shippingRouter from './routes/shippingRoutes.js';
import orderRouter from './routes/orderRoutes.js';
// 1. Load environment variables
dotenv.config();

// 2. Initialize app
const app = express();

// Define allowed origins
const allowedOrigins = [
	'http://localhost:5173', // Local frontend
	'https://server-bnvf.onrender.com', // backend domain (self)
	'https://client-7y34.onrender.com', // Render frontend URL
	'https://42c6240be539.ngrok-free.app',
	'https://marketplace-v01.netlify.app',
];

// Configure CORS properly
app.use(
	cors({
		origin: function (origin, callback) {
			if (!origin || allowedOrigins.includes(origin)) {
				callback(null, true);
			} else {
				console.log('❌ Blocked by CORS:', origin);
				callback(new Error('CORS not allowed for this origin'));
			}
		},
		credentials: true,
	})
);

app.post('/checkout/webhook', express.raw({ type: 'application/json' }), stripeWebhook);

app.use(express.json()); // for parsing JSON requests
app.use((req, res, next) => {
	console.log(`[${req.method}] ${req.url}`);
	console.log('Incoming body:', req.body);
	next();
});

app.use('/users', userRouter);
app.use('/categories', categoryRouter);
app.use('/uploads', sellerRouter);
app.use('/products', productRouter);
app.use('/cart', cartRouter);
app.use('/checkout', checkoutRouter);
app.use('/wishlist', wishlistRouter);
app.use('/store', storeRouter);
app.use('/shipping', shippingRouter);
app.use('/orders', orderRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}`);
});
