import type { Vecicle } from "@prisma/client";
import { AppError } from "../../utils/AppError";
import { prisma } from "../../lib/prisma";

const addVehicle = async (payload: Vecicle, ownerId: string) => {
  try {
    const result = await prisma.vecicle.create({
      data: {
        ...payload,
        ownerId,
      },
    });

    return {
      success: true,
      message: "Vehicle added successfully",
      data: result,
    };
  } catch (error) {
    console.log("Error in vehicleService.addVehicle:", error);

    if (error instanceof AppError) throw error;

    throw new AppError("Failed to add vehicle", 500);
  }
};

const getVehicles = async () => {
  try {
    const result = await prisma.vecicle.findMany();

    return {
      success: true,
      message: "Vehicles fetched successfully",
      data: result,
    };
  } catch (error) {
    console.log("Error in vehicleService.getVehicles:", error);

    if (error instanceof AppError) throw error;

    throw new AppError("Failed to get vehicles", 500);
  }
};

export const vehicleService = {
  addVehicle,
  getVehicles,
};
