import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';

import meetingRouter from './routes/meetingRoutes';
import taskRouter from './routes/taskRoutes';
import insightRouter from './routes/insightRoutes';
import authRouter from './routes/authRoutes';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'Smart Meeting API',
    version: '1.0.0',
  },
  paths: {
    '/meetings': {
      get: {
        summary: 'Get meetings',
        responses: { 200: { description: 'List of meetings' } },
      },
    },
    '/tasks': {
      get: {
        summary: 'Get tasks',
        responses: { 200: { description: 'List of tasks' } },
      },
    },
    '/insights': {
      get: {
        summary: 'Get insights',
        responses: { 200: { description: 'List of insights' } },
      },
    },
    '/auth/login': {
      post: {
        summary: 'Login',
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  email: { type: 'string' },
                  password: { type: 'string' },
                },
              },
            },
          },
        },
        responses: { 200: { description: 'JWT token' } },
      },
    },
  },
};

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/meetings', meetingRouter);
app.use('/tasks', taskRouter);
app.use('/insights', insightRouter);
app.use('/auth', authRouter);

const port = process.env.PORT || 4000;

app.listen(port, () => {
  console.log(`API running on port ${port}`);
});
