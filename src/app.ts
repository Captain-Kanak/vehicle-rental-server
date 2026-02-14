import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import cors from "cors";
import { authRouter } from "./modules/auth/auth.route";
import errorHandler from "./utils/error-handler";
import { vehicleRouter } from "./modules/vehicle/vehicle.route";
import cookieParser from "cookie-parser";

export const app: Application = express();

app.use(cookieParser());
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:3000"],
    credentials: true,
  }),
);

app.get("/", (req: Request, res: Response) => {
  return res.status(200).json({
    success: true,
    message: "Vehicle Rental Server is Running!",
  });
});

app.get("/api/v1", (req: Request, res: Response) => {
  return res.status(200).json({
    success: true,
    message: "Vehicle Rental API v1 is Running!",
  });
});

// ==============================

app.use("/api/v1/auth", authRouter);

app.use("/api/v1/vehicles", vehicleRouter);

// ==============================

app.use((req: Request, res: Response) => {
  return res.status(404).json({
    success: false,
    message: "404 Route not found",
    route: req.originalUrl,
  });
});

app.use(errorHandler);
