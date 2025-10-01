import { Router } from 'express';
import * as videoController from '../controllers/videoController.js';
import * as starController from '../controllers/starController.js';
import * as leaderboardController from '../controllers/leaderboardController.js';
import { validate, getVideoValidation, videoSubmitValidation, leaderboardValidation } from '../middleware/validation.js';

const router = Router();

router.get(
    '/videos/:id',
    validate(getVideoValidation),
    videoController.getVideoById
);

router.post(
    '/videos/submit',
    validate(videoSubmitValidation),
    starController.submitVideoWatch
);

router.get(
    '/leaderboard',
    validate(leaderboardValidation),
    leaderboardController.getLeaderboard
);

export default router; 