import { Request, Response } from 'express';
import userService from './user.service';
import { sendSuccess, sendError } from '../../utils/response.util';

class UserController {
  async createUser(req: Request, res: Response): Promise<void> {
    try {
      const user = await userService.createUser(req.body);
      const { password, ...userWithoutPassword } = user;
      sendSuccess(res, 201, 'User created successfully', userWithoutPassword);
    } catch (error: any) {
      sendError(res, 400, error.message);
    }
  }

  async getUser(req: Request, res: Response): Promise<void> {
    try {
      const user = await userService.getUserById(req.params.id);
      sendSuccess(res, 200, 'User retrieved successfully', user);
    } catch (error: any) {
      sendError(res, 404, error.message);
    }
  }

  async getAllUsers(req: Request, res: Response): Promise<void> {
    try {
      const result = await userService.getAllUsers(req.query);
      sendSuccess(res, 200, 'Users retrieved successfully', result);
    } catch (error: any) {
      sendError(res, 400, error.message);
    }
  }

  async changePassword(req: Request, res: Response): Promise<void> {
    try {
      const { currentPassword, newPassword } = req.body;
      const result = await userService.changePassword(
        req.user!.id,
        currentPassword,
        newPassword
      );
      sendSuccess(res, 200, result.message);
    } catch (error: any) {
      sendError(res, 400, error.message);
    }
  }

  async deleteUser(req: Request, res: Response): Promise<void> {
    try {
      const result = await userService.deleteUser(req.params.id);
      sendSuccess(res, 200, result.message);
    } catch (error: any) {
      sendError(res, 400, error.message);
    }
  }
}

export default new UserController();
