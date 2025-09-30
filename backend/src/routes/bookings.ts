import { Router } from 'express';
import { Booking } from '../models/Booking';

const router = Router();

router.get('/', async (req, res) => {
	const { userId, role } = req.query as { userId?: string; role?: string };
	const filter: any = {};
	if (userId && role === 'student') filter.studentId = userId;
	if (userId && role === 'tutor') filter.tutorId = userId;
	const bookings = await Booking.find(filter).sort({ startTime: -1 }).limit(100);
	res.json(bookings);
});

router.post('/', async (req, res) => {
	try {
		const booking = await Booking.create(req.body);
		res.status(201).json(booking);
	} catch (e) {
		res.status(400).json({ message: 'Create failed' });
	}
});

router.put('/:id/cancel', async (req, res) => {
	const booking = await Booking.findByIdAndUpdate(
		req.params.id,
		{ status: 'cancelled' },
		{ new: true }
	);
	if (!booking) return res.status(404).json({ message: 'Not found' });
	res.json(booking);
});

router.delete('/:id', async (req, res) => {
	await Booking.findByIdAndDelete(req.params.id);
	res.status(204).end();
});

export default router;


