
import express from 'express';
import { handleSubmit } from '../controllers/AeaAffPI.controller.js';

const router = express.Router();

router.post('/submit', handleSubmit);

export default router;
