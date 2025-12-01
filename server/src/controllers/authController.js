import asyncHandler from 'express-async-handler';
import { loginUser } from '../services/authService.js';

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const data = await loginUser({ email, password });
  res.json({ success: true, ...data });
});

