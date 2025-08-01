import express from 'express';
import { contribute, leaderboard } from '../controllers/contributionController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/contribute', verifyToken, contribute);
router.get('/leaderboard', leaderboard);

export default router;
