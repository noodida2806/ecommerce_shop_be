import { Request } from 'express';

export interface CustomRequest extends Request {
  user?: any;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}