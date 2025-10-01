import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../types';

export const healthCheck = async (
  req: Request,
  res: Response<ApiResponse>,
  next: NextFunction
) => {
  try {
    res.status(200).json({
      success: true,
      message: 'Server is running',
      data: {
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV,
      },
    });
  } catch (error) {
    next(error);
  }
};