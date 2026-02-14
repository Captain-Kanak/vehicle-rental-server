import type { User, UserRole } from "@prisma/client";
import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError";
import { verifyNextAuthToken } from "../utils/auth.utils";

export const authMiddleware = (...roles: UserRole[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token =
        req.cookies["__Secure-next-auth.session-token"] ||
        req.cookies["next-auth.session-token"];

      if (!token) {
        throw new AppError("Unauthorized", 401);
      }

      const session = (await verifyNextAuthToken(token)) as User;

      if (!session?.role) {
        throw new AppError("Invalid session", 401);
      }

      if (roles.length && !roles.includes(session.role as UserRole)) {
        throw new AppError("Forbidden", 403);
      }

      req.user = session;

      next();
    } catch (error) {
      console.log(error);

      if (error instanceof AppError) {
        throw error;
      }

      next(error);
    }
  };
};
