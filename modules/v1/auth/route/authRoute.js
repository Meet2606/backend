import express from 'express';

import authController from '../controller/authController.js';

const router = express.Router();

router.post('/login', authController.login);

router.get('/get-user-details', authController.getUserDetails);

export default router;
