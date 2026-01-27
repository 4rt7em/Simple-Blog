//user.service.test.js
//user registartion check
//password hashing check
//email existance and password length check

import bcrypt from 'bcrypt';
import { registerUser } from '../../src/user/user.service.js';
import * as userRepo from '../../src/user/user.repository.js';

jest.mock('../../src/user/user.repository.js');

describe('UserService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should hash the password and create a user', async () => {
    userRepo.findUserByEmail.mockResolvedValue(null);
    userRepo.createUser.mockResolvedValue({ id: 1, email: 'test@test.com' });

    const user = await registerUser({
      name: 'Test',
      email: 'test@test.com',
      password: 'password123'
    });

    expect(userRepo.createUser).toHaveBeenCalled();
    const hashedPassword = userRepo.createUser.mock.calls[0][0].passwordHash;
    const match = await bcrypt.compare('password123', hashedPassword);
    expect(match).toBe(true);
  });

  it('should throw error if email exists', async () => {
    userRepo.findUserByEmail.mockResolvedValue({ id: 1 });
    await expect(registerUser({ name: 'T', email: 'a@a.com', password: '123456' }))
      .rejects.toThrow('Email already in use');
  });

  it('should throw error if password too short', async () => {
    userRepo.findUserByEmail.mockResolvedValue(null);
    await expect(registerUser({ name: 'T', email: 'a@a.com', password: '123' }))
      .rejects.toThrow('Password too short');
  });
});
