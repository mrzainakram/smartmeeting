import { Router } from 'express';
import { query } from '../config/database';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const authRouter = Router();

// Dummy user table logic for demo
const users: any[] = [
  { id: 1, email: 'admin@demo.com', password: bcrypt.hashSync('password', 10) },
];

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

authRouter.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1d' });
  res.json({ token });
});

export default authRouter;
