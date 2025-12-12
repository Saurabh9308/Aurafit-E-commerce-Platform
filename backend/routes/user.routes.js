import express from 'express';
import {signup, login, logout, getUserProfile} from '../controller/user.controller.js'
import { protect } from '../middleware/user.middleware.js';


const router = express.Router();

router.post('/signup', signup)
router.post('/login',login)
router.post('/logout', logout)

router.get('/profile', protect, getUserProfile);
export default router;