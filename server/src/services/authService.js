import jwt from 'jsonwebtoken';
import { StatusCodes } from 'http-status-codes';
import User from '../models/User.js';
import env from '../config/env.js';

const generateToken = (userId) =>
  jwt.sign({ id: userId }, env.jwtSecret, { expiresIn: '7d' });

export const findUserByEmail = (email) => User.findOne({ email });

export const loginUser = async ({ email }) => {
  const normalizedEmail = email.toLowerCase();
  const user = await findUserByEmail(normalizedEmail);

  if (!user) {
    const error = new Error('Invalid credentials');
    error.statusCode = StatusCodes.UNAUTHORIZED;
    throw error;
  }

  user.lastLoginAt = new Date();
  await user.save();

  return {
    token: generateToken(user._id),
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  };
};

export const seedDefaultAdmin = async () => {
  const adminEmail = 'admin@crm.local';
  const existingAdmin = await findUserByEmail(adminEmail);

  if (!existingAdmin) {
    await User.create({
      name: 'Admin',
      email: adminEmail,
      password: 'Admin@123',
      role: 'admin'
    });
    console.log(
      'Seeded default admin credentials -> email: admin@crm.local / password: Admin@123'
    );
  }
};

