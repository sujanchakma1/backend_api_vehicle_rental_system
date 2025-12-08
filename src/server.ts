import express, { Request, Response } from "express";
import config from "./config/config";
import { authRoutes } from "./modules/auth/auth.route";
import { vehicleRoutes } from "./modules/vehicles/vehicles.route";
import initDB from "./config/Db";
import { userRoutes } from "./modules/users/users.route";
import { bookingRoutes } from "./modules/bookings/bookings.route";
const app = express();
const port = config.port;

app.use(express.json());
initDB();

//API
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/vehicles", vehicleRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/bookings", bookingRoutes);

//* Unknown route


app.get("/", (req: Request, res: Response) => {
  res.send("Vehicle Rental System is Running");
});

app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.path,
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
