import User from '../models/User.js';
import Video from '../models/Video.js';
import Star from '../models/Star.js';
import { ValidationError, DataNotFound } from '../errors/customError.js';

export async function submitVideoWatch({ videoId, email }) {
  if (!Number.isInteger(parseInt(videoId))) {
    throw new ValidationError('Invalid video ID');
  }

  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new DataNotFound('User not found');
  }

  const video = await Video.findByPk(videoId);
  if (!video) {
    throw new DataNotFound('Video not found');
  }

  const existingStar = await Star.findOne({ where: { userId: user.id, videoId } });
  if (existingStar) {
    throw new ValidationError('Video already watched by user');
  }

  await Star.create({ userId: user.id, videoId, stars: video.score });
} 