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
}

const register = async (payload: RegisterUserInput) => {
  const { name, email, password, image, role } = payload;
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
        createdAt: true,
        updatedAt: true,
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

const login = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new AppError("User not found", 404);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new AppError("Invalid credentials", 401);
    }

    return {
      success: true,
      message: "User logged in successfully",
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        image: user.image,
        dateOfBirth: user.dateOfBirth,
        phone: user.phone,
        address: user.address,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    };
  } catch (error) {
    console.log("Error in authService.login:", error);

    if (error instanceof AppError) throw error;

    throw new AppError("Failed to login user", 500);
  }
};

export const authService = {
  register,
  login,
};
