import { Request, Response } from 'express';
import adminService from './admin.service';
import { sendSuccess, sendError } from '../../utils/response.util';

class AdminController {
  async getDashboard(req: Request, res: Response): Promise<void> {
    try {
      const stats = await adminService.getDashboardStats();
      sendSuccess(res, 200, 'Dashboard stats retrieved successfully', stats);
    } catch (error: any) {
      sendError(res, 400, error.message);
    }
  }
}

export default new AdminController();
