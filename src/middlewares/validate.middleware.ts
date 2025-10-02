import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { NextFunction, Request, Response } from "express";

// middleware validate dữ liệu request body
export const validateMiddleware = (dtoClass: any) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    // Khởi tạo object từ class dto và gán giá trị từ request body
    const dto = plainToInstance(dtoClass, req.body);

    // Validate
    const errors = await validate(dto, { whitelist: true, forbidNonWhitelisted: true });
    if (errors.length > 0) {
      const errorMap: Record<string, string> = {};
      errors.forEach((error) => {
        if (error.constraints) {
          errorMap[error.property] = Object.values(error.constraints)[0]
        }
      });
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: errorMap
      });
    }

    next();
  };
};