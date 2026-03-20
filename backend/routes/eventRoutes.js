import express from 'express';
import { generateVenue, getHistory, deleteEvent } from '../controllers/eventController.js';

const router = express.Router();

// POST /api/generate - Generate venue recommendation
router.post('/generate', generateVenue);

// GET /api/history - Get all event history
router.get('/history', getHistory);

// DELETE /api/history/:id - Delete specific event
router.delete('/history/:id', deleteEvent);

export default router;
