import type { NextFunction, Request, Response } from "express";
import { AppError } from "../../utils/AppError";
import { vehicleService } from "./vehicle.service";

const addVehicle = async (req: Request, res: Response, next: NextFunction) => {
  const {
    title,
    description,
    brand,
    model,
    color,
    year,
    type,
    registrationNumber,
    pricePerHour,
    fuelType,
    seats,
  } = req.body;
  const ownerId = req.user?.id;
  try {
    if (!ownerId) {
      throw new AppError("User not found", 404);
    }

    if (
      !title ||
      !description ||
      !brand ||
      !model ||
      !color ||
      !year ||
      !type ||
      !registrationNumber ||
      !pricePerHour ||
      !fuelType ||
      !seats
    ) {
      throw new AppError("All fields are required", 400);
    }

    const result = await vehicleService.addVehicle(req.body, ownerId);

    return res.status(201).json(result);
  } catch (error) {
    console.log("Error in vehicleController.addVehicle:", error);

    if (error instanceof AppError) return next(error);

    next(error);
  }
};

export const vehicleController = {
  addVehicle,
};
