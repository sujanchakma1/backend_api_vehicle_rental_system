import { Router } from "express";
import { userController } from "./users.controller";
import auth from "../../middleware/auth";
import authorize from "../../middleware/authorize";

const router = Router();

router.get("/", authorize(["admin"]), userController.getUser)
router.put("/:userId", auth, userController.updateUser)
router.delete("/:userId", authorize(["admin"]),userController.deleteUser)

export const userRoutes = router;
