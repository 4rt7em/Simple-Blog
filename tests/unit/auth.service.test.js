//auth.service.test.js
//login credentials check

import bcrypt from 'bcrypt';
import { login } from '../../src/auth/auth.controller.js';
import * as userRepo from '../../src/user/user.repository.js';

jest.mock('../../src/user/user.repository.js');

describe('AuthService', () => {
  let req, res;

  beforeEach(() => {
    req = { body: {}, session: {} };
    res = { json: jest.fn(), status: jest.fn().mockReturnThis() };
    jest.clearAllMocks();
  });

  it('logs in with correct credentials', async () => {
    const hashed = await bcrypt.hash('pass123', 10);
    userRepo.findUserByEmail.mockResolvedValue({ id: 1, role: 'USER', password_hash: hashed });
    req.body = { email: 'test@test.com', password: 'pass123' };

    await login(req, res);

    expect(req.session.user).toEqual({ id: 1, role: 'USER' });
    expect(res.json).toHaveBeenCalledWith({ message: 'Logged in' });
  });

  it('rejects wrong password', async () => {
    const hashed = await bcrypt.hash('pass123', 10);
    userRepo.findUserByEmail.mockResolvedValue({ id: 1, role: 'USER', password_hash: hashed });
    req.body = { email: 'test@test.com', password: 'wrong' };

    await login(req, res);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ message: 'Invalid credentials' });
  });
});
