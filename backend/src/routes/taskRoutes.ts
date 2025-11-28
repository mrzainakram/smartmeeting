import { Router } from 'express';

const taskRouter = Router();

const tasks = [
  { title: "Finalize Q1 roadmap", owner: "Ava", due: "Jan 12" },
  { title: "Prepare budget slides", owner: "Noah", due: "Jan 10" },
  { title: "Customer journey audit", owner: "Mia", due: "Jan 15" },
];

taskRouter.get('/', (_req, res) => {
  res.json({ tasks });
});

taskRouter.post('/auto-assign', (req, res) => {
  // Dummy auto-assignment logic
  res.json({ assigned: tasks, message: "Auto assignment demo" });
});

export default taskRouter;
