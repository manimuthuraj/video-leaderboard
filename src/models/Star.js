import { DataTypes } from 'sequelize';
import { sequelize } from '../../db.js';
import User from './User.js';
import Video from './Video.js';

const Star = sequelize.define('Star', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    references: {
      model: User,
      key: 'id',
    },
  },
  videoId: {
    type: DataTypes.INTEGER,
    references: {
      model: Video,
      key: 'id',
    },
  },
  stars: {
    type: DataTypes.INTEGER,
    defaultValue: 20,
  },
});

Star.belongsTo(User, { foreignKey: 'userId' });
Star.belongsTo(Video, { foreignKey: 'videoId' });
User.hasMany(Star, { foreignKey: 'userId' });
Video.hasMany(Star, { foreignKey: 'videoId' });

export default Star; 