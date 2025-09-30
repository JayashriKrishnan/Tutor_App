import { Router } from 'express';
import { Tutor } from '../models/Tutor';

const router = Router();

router.get('/', async (_req, res) => {
	const tutors = await Tutor.find().limit(100);
	res.json(tutors);
});

router.get('/:id', async (req, res) => {
	const tutor = await Tutor.findById(req.params.id);
	if (!tutor) return res.status(404).json({ message: 'Not found' });
	res.json(tutor);
});

router.post('/', async (req, res) => {
	try {
		const tutor = await Tutor.create(req.body);
		res.status(201).json(tutor);
	} catch (e) {
		res.status(400).json({ message: 'Create failed' });
	}
});

router.put('/:id', async (req, res) => {
	const tutor = await Tutor.findByIdAndUpdate(req.params.id, req.body, { new: true });
	if (!tutor) return res.status(404).json({ message: 'Not found' });
	res.json(tutor);
});

router.delete('/:id', async (req, res) => {
	await Tutor.findByIdAndDelete(req.params.id);
	res.status(204).end();
});

export default router;


