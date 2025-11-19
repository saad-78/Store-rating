import { Request, Response } from 'express';
import ratingService from './rating.service';
import { sendSuccess, sendError } from '../../utils/response.util';

class RatingController {
  async submitRating(req: Request, res: Response): Promise<void> {
    try {
      const { storeId, rating } = req.body;
      const result = await ratingService.submitRating(req.user!.id, storeId, rating);
      sendSuccess(res, 200, 'Rating submitted successfully', result);
    } catch (error: any) {
      sendError(res, 400, error.message);
    }
  }
}

export default new RatingController();
