import { Router } from "express";
import { vehicleController } from "./vehicles.controller";
import authorize from "../../middleware/authorize";

const router = Router()
router.post("/", authorize(["admin"]),vehicleController.createVehicle)
router.get("/", vehicleController.getVehicle)
router.get("/:vehicleId", vehicleController.getSingleVehicle)
router.put("/:vehicleId", authorize(["admin"]),vehicleController.updateVehicle)
router.delete("/:vehicleId",authorize(["admin"]), vehicleController.deleteVehicle)

export const vehicleRoutes = router