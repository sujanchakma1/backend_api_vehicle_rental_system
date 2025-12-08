import { Request, Response } from "express";
import { bookingServices } from "./booking.service";

const createBooking = async (req: Request, res: Response) => {
  try {
    const result = await bookingServices.createBooking(req.body);

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: result,
    });
  } catch (err: any) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

const getAllBookings = async (req: any, res: Response) => {
  try {
    const result = await bookingServices.getAllBookings(req.user);

    res.status(200).json(result);
  } catch (err: any) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

const updateBooking = async (req: any, res: Response) => {
  try {
    const bookingId = Number(req.params.bookingId);
    const { status } = req.body;
    const user = req.user;

    const result = await bookingServices.updateBooking(bookingId, status, user);

    let message =
      status === "returned"
        ? "Booking marked as returned. Vehicle is now available"
        : status === "cancelled"
        ? "Booking cancelled successfully"
        : "Booking updated";

    res.status(200).json({
      success: true,
      message,
      data: result,
    });
  } catch (err: any) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};
export const bookingController = {
  createBooking,
  getAllBookings,
  updateBooking
};
