import { Router } from 'express';

const insightRouter = Router();

const insights = [
  { label: "Meeting Load", value: "18 hrs", change: "+12% vs last week" },
  { label: "Focus Time", value: "26 hrs", change: "-8% vs target" },
  { label: "Action rate", value: "92%", change: "+5% since Nov" },
];

insightRouter.get('/', (_req, res) => {
  res.json({ insights });
});

export default insightRouter;
