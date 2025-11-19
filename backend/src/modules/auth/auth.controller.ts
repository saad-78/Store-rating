import { Request, Response } from 'express';
import authService from './auth.service';
import { sendSuccess, sendError } from '../../utils/response.util';

class AuthController {
  async signup(req: Request, res: Response): Promise<void> {
    try {
      const result = await authService.signup(req.body);
      sendSuccess(res, 201, 'User registered successfully', result);
    } catch (error: any) {
      sendError(res, 400, error.message);
    }
  }

  async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;
      const result = await authService.login(email, password);
      sendSuccess(res, 200, 'Login successful', result);
    } catch (error: any) {
      sendError(res, 401, error.message);
    }
  }

  async getProfile(req: Request, res: Response): Promise<void> {
    sendSuccess(res, 200, 'Profile retrieved successfully', req.user);
  }
}

export default new AuthController();
