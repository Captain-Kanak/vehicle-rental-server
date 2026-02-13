import type { NextFunction, Request, Response } from "express";
import { AppError } from "../../utils/AppError";
import { authService } from "./auth.service";

const register = async (req: Request, res: Response, next: NextFunction) => {
  const { name, email, password, image, role } = req.body;

  try {
    if (!name || !email || !password) {
      throw new AppError("Name, email and password are required", 400);
    }

    const result = await authService.register({
      name,
      email,
      password,
      image,
      role,
    });

    res.status(201).json(result);
  } catch (error) {
    console.log("Error in authController.register:", error);

    if (error instanceof AppError) return next(error);

    next(error);
  }
};

const login = async (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      throw new AppError("Email and password are required", 400);
    }

    const result = await authService.login({ email, password });

    res.status(200).json(result);
  } catch (error) {
    console.log("Error in authController.login:", error);

    if (error instanceof AppError) return next(error);

    next(error);
  }
};

export const authController = {
  register,
  login,
};
