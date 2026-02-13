import { Router } from "express";
import { authController } from "./auth.controller";

const router: Router = Router();

router.post("/register", authController.register);

export { router as authRouter };
