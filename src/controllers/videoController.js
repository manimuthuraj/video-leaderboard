import * as videoService from '../services/videoService.js';

export const getVideoById = async (req, res, next) => {
  try {
    const videoId = req.params.id;
    const video = await videoService.getVideoById(videoId);
    if (!video) {
      return res.status(404).json({ error: 'Video not found' });
    }
    res.json(video);
  } catch (err) {
    next(err);
  }
}; 