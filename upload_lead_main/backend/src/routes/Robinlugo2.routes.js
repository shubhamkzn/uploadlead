// routes/robinlugo2.routes.js
import express from 'express';
import uploadRetainer4files from '../middleware/uploadRetainer4files.js'; // Fixed path
import { handleSubmit } from '../controllers/Robinlugo2.controller.js';

const router = express.Router();

router.post('/submit', uploadRetainer4files, handleSubmit);

export default router;