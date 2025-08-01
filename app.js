import express from 'express';
import cors from 'cors';

import authRoutes from './routes/authRoutes.js';
import verificationRoutes from './routes/verificationRoutes.js';
import contributionRoutes from './routes/contributionRoutes.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use(authRoutes);
app.use(verificationRoutes);
app.use(contributionRoutes);

export default app;
