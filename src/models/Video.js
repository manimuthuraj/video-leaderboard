import { DataTypes } from 'sequelize';
import { sequelize } from '../../db.js';

const Video = sequelize.define('Video', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  url: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      isUrl: true,
    },
  },
  category: {
    type: DataTypes.STRING,
    allowNull: true, // Optional, for flexibility
  },
  thumbnailUrl: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: {
      isUrl: { msg: 'Invalid thumbnail URL' },
      isNullableUrl(value) {
        if (value !== null && !/^https?:\/\/[^\s$.?#].[^\s]*$/.test(value)) {
          throw new Error('Invalid thumbnail URL');
        }
      },
    },
  },
  score: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 20
  }
});

export default Video;

