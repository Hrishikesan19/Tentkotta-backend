import express from 'express';
import { login, register } from '../controllers/authController.js';

const router = express.Router();
router.post('/login', login);
router.post('/join', register);

export default router;
