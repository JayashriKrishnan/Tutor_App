import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes from './routes/auth';
import tutorRoutes from './routes/tutors';
import bookingRoutes from './routes/bookings';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
	res.json({ ok: true });
});

app.use('/auth', authRoutes);
app.use('/tutors', tutorRoutes);
app.use('/bookings', bookingRoutes);

const port = process.env.PORT || 4000;
const mongoUri = process.env.MONGODB_URI || '';

async function start() {
	try {
		if (!mongoUri) {
			console.warn('MONGODB_URI not set. Server will start without DB connection.');
		} else {
			await mongoose.connect(mongoUri);
			console.log('Connected to MongoDB');
		}

		app.listen(port, () => {
			console.log(`API listening on http://localhost:${port}`);
		});
	} catch (err) {
		console.error('Startup error:', err);
		process.exit(1);
	}
}

start();


