import * as starService from '../services/starService.js';

export const submitVideoWatch = async (req, res, next) => {
  try {
    const { videoId } = req.body;
    const email = req.headers['x-user-email'];
    await starService.submitVideoWatch({ videoId, email });
    res.status(201).json({ message: 'Video watch recorded, 20 stars awarded' });
  } catch (err) {
    next(err);
  }
}; 