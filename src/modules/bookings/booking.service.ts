import { pool } from "../../config/Db";

const formatDate = (date: Date | string) => {
  const d = new Date(date);
  return d.toISOString().split("T")[0];
};

const createBooking = async (payload: Record<string, any>) => {
  const { customer_id, vehicle_id, rent_start_date, rent_end_date } = payload;

  const vehicleRes = await pool.query(`SELECT * FROM vehicles WHERE id = $1`, [
    vehicle_id,
  ]);
  if (vehicleRes.rows.length === 0) {
    throw new Error("Vehicle not found");
  }

  const vehicle = vehicleRes.rows[0];

  if (vehicle.availability_status === "booked") {
    throw new Error("This vehicle is already booked");
  }

  const start = new Date(rent_start_date);
  const end = new Date(rent_end_date);

  const diffTime = end.getTime() - start.getTime();
  const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (totalDays <= 0) {
    throw new Error("Invalid rent dates");
  }

  const totalPrice = totalDays * vehicle.daily_rent_price;

  const bookingRes = await pool.query(
    `
      INSERT INTO bookings(customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, status)
      VALUES($1, $2, $3, $4, $5, 'active')
      RETURNING *
    `,
    [customer_id, vehicle_id, rent_start_date, rent_end_date, totalPrice]
  );

  await pool.query(
    `UPDATE vehicles SET availability_status = 'booked' WHERE id = $1`,
    [vehicle_id]
  );

  const booking = bookingRes.rows[0];

  return {
    id: booking.id,
    customer_id: booking.customer_id,
    vehicle_id: booking.vehicle_id,
    rent_start_date: formatDate(booking.rent_start_date),
    rent_end_date: formatDate(booking.rent_end_date),
    total_price: Number(booking.total_price),
    status: booking.status,
    vehicle: {
      vehicle_name: vehicle.vehicle_name,
      daily_rent_price: vehicle.daily_rent_price,
    },
  };
};

const getAllBookings = async (user: any) => {
  const isAdmin = user.role === "admin";
  let query;
  let params: any = [];

  if (isAdmin) {
    query = `
      SELECT 
        b.id, b.customer_id, b.vehicle_id,
        b.rent_start_date, b.rent_end_date, b.total_price, b.status,
        u.name as customer_name, u.email as customer_email,
        v.vehicle_name, v.registration_number
      FROM bookings b
      JOIN users u ON b.customer_id = u.id
      JOIN vehicles v ON b.vehicle_id = v.id
      ORDER BY b.id DESC
    `;
  }

  else {
    query = `
      SELECT 
        b.id, b.vehicle_id,
        b.rent_start_date, b.rent_end_date, b.total_price, b.status,
        v.vehicle_name, v.registration_number, v.type
      FROM bookings b
      JOIN vehicles v ON b.vehicle_id = v.id
      WHERE b.customer_id = $1
      ORDER BY b.id DESC
    `;
    params = [user.id];
  }

  const result = await pool.query(query, params);

  const data = result.rows.map((row) => {
    if (isAdmin) {
      return {
        id: row.id,
        customer_id: row.customer_id,
        vehicle_id: row.vehicle_id,
        rent_start_date: formatDate(row.rent_start_date),
        rent_end_date: formatDate(row.rent_end_date),
        total_price: Number(row.total_price),
        status: row.status,
        customer: {
          name: row.customer_name,
          email: row.customer_email,
        },
        vehicle: {
          vehicle_name: row.vehicle_name,
          registration_number: row.registration_number,
        },
      };
    } else {
      return {
        id: row.id,
        vehicle_id: row.vehicle_id,
        rent_start_date: formatDate(row.rent_start_date),
        rent_end_date: formatDate(row.rent_end_date),
        total_price: Number(row.total_price),
        status: row.status,
        vehicle: {
          vehicle_name: row.vehicle_name,
          registration_number: row.registration_number,
          type: row.type,
        },
      };
    }
  });

  return {
    success: true,
    message: isAdmin
      ? "Bookings retrieved successfully"
      : "Your bookings retrieved successfully",
    data,
  };
};

const updateBooking = async (bookingId: number, status: string, user: any) => {
  const bookingRes = await pool.query(`SELECT * FROM bookings WHERE id = $1`, [
    bookingId,
  ]);
  if (bookingRes.rows.length === 0) {
    throw new Error("Booking not found");
  }

  const booking = bookingRes.rows[0];

  if (user.role === "customer") {
    if (booking.customer_id !== user.id) {
      throw new Error("You are not allowed to update this booking");
    }

    if (status !== "cancelled") {
      throw new Error("Customers can only cancel their bookings");
    }

    if (booking.status !== "active") {
      throw new Error("Cannot cancel a non-active booking");
    }
  }

  const updated = await pool.query(
    `
      UPDATE bookings
      SET status = $1
      WHERE id = $2
      RETURNING *
    `,
    [status, bookingId]
  );

  const updatedBooking = updated.rows[0];

  if (status === "returned" && user.role === "admin") {
    await pool.query(
      `UPDATE vehicles SET availability_status = 'available' WHERE id = $1`,
      [updatedBooking.vehicle_id]
    );

    return {
      ...updatedBooking,
      rent_start_date: formatDate(updatedBooking.rent_start_date),
      rent_end_date: formatDate(updatedBooking.rent_end_date),
      total_price: Number(updatedBooking.total_price),
      vehicle: { availability_status: "available" },
    };
  }

  return {
    ...updatedBooking,
    rent_start_date: formatDate(updatedBooking.rent_start_date),
    rent_end_date: formatDate(updatedBooking.rent_end_date),
    total_price: Number(updatedBooking.total_price),
  };
};


export const bookingServices = {
  createBooking,
  getAllBookings,
  updateBooking
};
