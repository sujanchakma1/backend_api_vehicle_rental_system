import { pool } from "../../config/Db";

const createVehicle = async (payload: Record<string, unknown>) => {
  if (!payload) {
    throw new Error("Request body is empty. Please provide vehicle data");
  }
  const {
    vehicle_name,
    type,
    registration_number,
    daily_rent_price,
    availability_status,
  } = payload;
  const result = await pool.query(
    `INSERT INTO vehicles(vehicle_name, type, registration_number, daily_rent_price, availability_status) VALUES($1, $2, $3, $4, $5) RETURNING *`,
    [
      vehicle_name,
      type,
      registration_number,
      daily_rent_price,
      availability_status,
    ]
  );
  return result;
};

const getVehicle = async () => {
  const result = await pool.query(`
    SELECT * FROM vehicles
    `);
  return result;
};

const getSingleVehicle = async (id: any) => {
  const result = await pool.query(`SELECT * FROM vehicles WHERE id = $1`, [id]);
  return result;
};
const updateVehicle = async (payload: Record<string, unknown>, id: any) => {
  const {
    vehicle_name,
    type,
    registration_number,
    daily_rent_price,
    availability_status,
  } = payload;
  const result = await pool.query(
    `UPDATE vehicles SET vehicle_name = $1, type = $2, registration_number = $3, daily_rent_price = $4, availability_status = $5 WHERE id = $6 RETURNING *`,
    [
      vehicle_name,
      type,
      registration_number,
      daily_rent_price,
      availability_status,
      id,
    ]
  );
  return result;
};
const deleteVehicle = async (id: any) => {
  // Step 1: Check status
  const check = await pool.query(
    `SELECT availability_status FROM vehicles WHERE id = $1`,
    [id]
  );

  if (check.rows[0].availability_status === "booked") {
    throw new Error("This vehicle is booked and cannot be deleted");
  }

  const result = await pool.query(
    `DELETE FROM vehicles WHERE id = $1 RETURNING *`,
    [id]
  );
  return result;
};
export const vehicleServices = {
  createVehicle,
  getVehicle,
  getSingleVehicle,
  updateVehicle,
  deleteVehicle,
};
