import { Op } from 'sequelize';
import User from '../models/User.js';
import Star from '../models/Star.js';
import Department from '../models/Department.js';
import { DataNotFound } from '../errors/customError.js';

export async function getLeaderboard({ page = 1, limit = 10, name, gender, department }) {
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const offset = (pageNum - 1) * limitNum;
  const userWhere = {};

  if (name) {
    userWhere[Op.or] = [
      { first: { [Op.like]: `%${name}%` } },
      { last: { [Op.like]: `%${name}%` } },
    ];
  }

  if (gender) {
    userWhere.gender = gender;
  }

  if (department) {
    const departmentRecord = await Department.findOne({ where: { title: { [Op.like]: `%${department}%` } } });
    if (departmentRecord) {
      userWhere.departmentId = departmentRecord.id;
    } else {
      throw new DataNotFound('Department not found');
    }
  }

  const leaderboard = await User.findAndCountAll({
    where: userWhere,
    attributes: [
      'id',
      'first',
      'last',
      'email',
      'gender',
      [Star.sequelize.fn('SUM', Star.sequelize.col('Stars.stars')), 'totalStars'],
    ],
    include: [
      { model: Star, attributes: [], required: false },
      { model: Department, attributes: ['title'] },
    ],
    group: ['User.id', 'Department.id'],
    order: [[Star.sequelize.fn('SUM', Star.sequelize.col('Stars.stars')), 'DESC']],
    limit: limitNum,
    offset,
    subQuery: false,
  });

  const totalUsers = Array.isArray(leaderboard.count) ? leaderboard.count.length : leaderboard.count;
  const totalPages = Math.ceil(totalUsers / limitNum);

  return {
    users: leaderboard.rows,
    pagination: {
      page: pageNum,
      limit: limitNum,
      totalPages,
      totalUsers,
    },
  };
} 