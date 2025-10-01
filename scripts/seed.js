import { sequelize } from '../db.js';
import Department from '../src/models/Department.js';
import User from '../src/models/User.js';
import Video from '../src/models/Video.js';
import Star from '../src/models/Star.js';

async function run() {
  await sequelize.sync();

  const departments = await Department.bulkCreate([
    { title: 'Engineering' },
    { title: 'Marketing' },
    { title: 'Sales' },
  ], { ignoreDuplicates: true });

  const [eng] = await Department.findAll({ where: { title: 'Engineering' }, limit: 1 });

  const users = await User.bulkCreate([
    { first: 'John', last: 'Doe', email: 'john.doe@example.com', gender: 'male', departmentId: eng?.id },
    { first: 'Jane', last: 'Smith', email: 'jane.smith@example.com', gender: 'female', departmentId: eng?.id },
  ], { ignoreDuplicates: true });

  const videos = await Video.bulkCreate([
    { title: 'Intro to Node', description: 'Basics', url: 'https://example.com/video1.mp4' },
    { title: 'Advanced Sequelize', description: 'ORM tips', url: 'https://example.com/video2.mp4' },
  ], { ignoreDuplicates: true });

  const john = await User.findOne({ where: { email: 'john.doe@example.com' } });
  const video1 = await Video.findOne({ where: { title: 'Intro to Node' } });

  if (john && video1) {
    const existing = await Star.findOne({ where: { userId: john.id, videoId: video1.id } });
    if (!existing) {
      await Star.create({ userId: john.id, videoId: video1.id, stars: 20 });
    }
  }

  console.log('Seeding complete');
  await sequelize.close();
}

run().catch(err => {
  console.error('Seeding failed', err);
  process.exit(1);
}); 