import { Request, Response } from "express";
import { userServices } from "./users.service";

const getUser = async (req: Request, res: Response) => {
  try {
    const result = await userServices.getUser();
    if (result.rows.length === 0) {
      res.status(200).json({
        success: true,
        message: "No User found",
        data: [],
      });
    } else {
      res.status(200).json({
        success: true,
        message: "User retrieved successfully",
        data: result.rows,
      });
    }
  } catch (err: any) {
    res.status(400).json({
      success: false,
      message: err.message,
      errors: err,
    });
  }
};

const updateUser = async (req: Request, res: Response) => {
  try {
    const requester = (req as any).user;
    const { userId } = req.params;
    const targetId = Number(userId);

    if (requester?.role === "customer" && requester.id !== targetId) {
      return res.status(403).json({
        success: false,
        message: "You can update only your own profile",
      });
    }

    if (requester?.role === "customer") {
      delete req.body.role;
    }

    const updatedUser = await userServices.updateUser(targetId, req.body);
    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
        data: [],
      });
    } else {
      return res.status(200).json({
        success: true,
        message: "User updated successfully",
        data: updatedUser,
      });
    }
  } catch (err: any) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

const deleteUser = async (req: Request, res: Response) => {
  try {
    const result = await userServices.deleteUser(req.params.userId);

    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
    } else {
      res.status(200).json({
        success: true,
        message: "User deleted successfully",
      });
    }
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
      details: err,
    });
  }
};

export const userController = {
  getUser,
  updateUser,
  deleteUser,
};
