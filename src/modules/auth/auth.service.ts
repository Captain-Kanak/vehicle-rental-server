import type { UserRole } from "@prisma/client";
import { prisma } from "../../lib/prisma";
import { AppError } from "../../utils/AppError";
import bcrypt from "bcryptjs";

interface RegisterUserInput {
  name: string;
  email: string;
  password: string;
  image?: string;
  role?: UserRole;
  dateOfBirth?: string;
  phone?: string;
  address?: string;
}

const register = async (payload: RegisterUserInput) => {
  const { name, email, password, image, role, dateOfBirth, phone, address } =
    payload;
  try {
    const isUserExist = await prisma.user.findUnique({
      where: { email },
    });

    if (isUserExist) {
      throw new AppError("User already exist", 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const userData: any = {
      name,
      email,
      password: hashedPassword,
    };

    if (image) userData.image = image;
    if (role) userData.role = role;
    if (dateOfBirth) userData.dateOfBirth = dateOfBirth;
    if (phone) userData.phone = phone;
    if (address) userData.address = address;

    const user = await prisma.user.create({
      data: userData,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        image: true,
        dateOfBirth: true,
        phone: true,
        address: true,
      },
    });

    return {
      success: true,
      message: "User registered successfully",
      data: user,
    };
  } catch (error) {
    console.log("Error in authService.register:", error);

    if (error instanceof AppError) throw error;

    throw new AppError("Failed to register user", 500);
  }
};

export const authService = {
  register,
};
