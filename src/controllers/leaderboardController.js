import * as leaderboardService from '../services/leaderboardService.js';

export const getLeaderboard = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, name, gender, department } = req.query;
    const result = await leaderboardService.getLeaderboard({ page, limit, name, gender, department });
    res.json(result);
  } catch (err) {
    next(err);
  }
}; 