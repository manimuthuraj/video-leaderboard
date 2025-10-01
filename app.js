
import express from 'express';
import app from './server.js';
import routes from './src/routes/index.js';
import errorHandler from './src/middleware/errorHandler.js';
import { sequelize } from './db.js';

app.use(express.json());
app.get('/heartbeat', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/rocked/v1', routes);
app.use(errorHandler);

sequelize.sync({ force: false }).then(() => {
  console.log('Database synced');
}).catch((err) => {
  console.error('Unable to sync database:', err);
});