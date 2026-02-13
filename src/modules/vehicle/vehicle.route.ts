import { Router } from "express";
import { vehicleController } from "./vehicle.controller";

const router: Router = Router();

router.post("/", vehicleController.addVehicle);

router.get("/", vehicleController.getVehicles);

export { router as vehicleRouter };
