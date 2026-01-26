// src/user/user.service.js
import bcrypt from 'bcrypt';
import { findUserByEmail, createUser } from './user.repository.js';

export async function registerUser({ name, email, password }) {
  const existing = await findUserByEmail(email);
  if (existing) {
    throw new Error('Email already in use');
  }

  if (password.length < 6) {
    throw new Error('Password too short');
  }

  const passwordHash = await bcrypt.hash(password, 12);

  return createUser({ name, email, passwordHash });
}
