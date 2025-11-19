import { Request, Response } from 'express';
import storeService from './store.service';
import { sendSuccess, sendError } from '../../utils/response.util';

class StoreController {
  async createStore(req: Request, res: Response): Promise<void> {
    try {
      const store = await storeService.createStore(req.body);
      sendSuccess(res, 201, 'Store created successfully', store);
    } catch (error: any) {
      sendError(res, 400, error.message);
    }
  }

  async getStore(req: Request, res: Response): Promise<void> {
    try {
      const store = await storeService.getStoreById(req.params.id);
      sendSuccess(res, 200, 'Store retrieved successfully', store);
    } catch (error: any) {
      sendError(res, 404, error.message);
    }
  }

  async getAllStores(req: Request, res: Response): Promise<void> {
    try {
      const result = await storeService.getAllStores(req.query, req.user?.id);
      sendSuccess(res, 200, 'Stores retrieved successfully', result);
    } catch (error: any) {
      sendError(res, 400, error.message);
    }
  }

  async getMyStore(req: Request, res: Response): Promise<void> {
    try {
      const store = await storeService.getStoreByOwnerId(req.user!.id);
      sendSuccess(res, 200, 'Store retrieved successfully', store);
    } catch (error: any) {
      sendError(res, 404, error.message);
    }
  }
}

export default new StoreController();
