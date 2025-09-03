// routes/C2aPowerPort.routes.js
import express from 'express';
import { handleSubmit } from '../controllers/C2aLleadsnec.controller.js';

const router = express.Router();

router.post('/submit', handleSubmit);

export default router;
