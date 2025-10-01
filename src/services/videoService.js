import Video from '../models/Video.js';
import { ValidationError } from '../errors/customError.js';

export async function getVideoById(videoId) {
  if (!Number.isInteger(parseInt(videoId))) {
    throw new ValidationError('Invalid video ID');
  }
  const video = await Video.findByPk(videoId, {
    attributes: ['id', 'title', 'description', 'url'],
  });
  return video;
} 