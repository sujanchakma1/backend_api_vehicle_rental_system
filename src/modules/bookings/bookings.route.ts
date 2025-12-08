import { Router } from "express";
import { bookingController } from "./bookings.controller";
import auth from "../../middleware/auth";

const router = Router()
router.post("/", auth, bookingController.createBooking)
export const bookingRoutes = router