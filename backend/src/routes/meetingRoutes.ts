import { Router } from 'express';

const meetingRouter = Router();

const meetings = [
  {
    id: 1,
    title: "Quarterly Strategy Sync",
    time: "Tue, 09:30 AM",
    participants: ["Ava", "Noah", "Mia"],
    conflicts: ["Noah busy 09:30–10:00"],
    suggestion: "Shift to 10:15 AM",
  },
  {
    id: 2,
    title: "Design Critique",
    time: "Wed, 02:00 PM",
    participants: ["Liam", "Zara"],
    conflicts: [],
    suggestion: "On time",
  },
];

meetingRouter.get('/', (_req, res) => {
  res.json({ data: meetings });
});

meetingRouter.post('/suggest', (req, res) => {
  // Dummy scheduler logic
  res.json({ slots: ["10:15 AM", "11:30 AM"], message: "Scheduler logic demo" });
});

export default meetingRouter;
