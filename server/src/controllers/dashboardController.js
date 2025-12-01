import asyncHandler from 'express-async-handler';
import { getDashboardStats } from '../services/contactService.js';

export const fetchStats = asyncHandler(async (req, res) => {
  const stats = await getDashboardStats();
  res.json({ success: true, data: stats });
});

