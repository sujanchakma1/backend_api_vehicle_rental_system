import { pool } from "../../config/Db";
import bcrypt from "bcryptjs";

const getUser = async () => {
  const result = pool.query(` SELECT id, name, email, phone, role 
    FROM users`);
  return result;
};

const updateUser = async (id: number, payload: Record<string, any>) => {
  const fields = [];
  const values = [];
  let index = 1;
  if (payload.password) {
    if (payload.password.length < 6) {
      throw new Error("Password must be at least 6 characters long");
    }
    payload.password = await bcrypt.hash(payload.password, 10);
  }
  for (const key in payload) {
    fields.push(`${key} = $${index}`);
    values.push(payload[key]);
    index++;
  }

  const query = `
    UPDATE users 
    SET ${fields.join(", ")} 
    WHERE id = $${index}
    RETURNING id, name, email, phone, role
  `;

  values.push(id);

  const result = await pool.query(query, values);
  return result.rows[0];
};

const deleteUser = async (id: any) => {
  const bookingCheck = await pool.query(
    `SELECT * FROM bookings WHERE customer_id = $1`,
    [id]
  );

  if (bookingCheck.rows.length > 0) {
    throw new Error("Cannot delete user: User has active bookings");
  }

  const result = await pool.query(
    `DELETE FROM users WHERE id = $1 RETURNING *`,
    [id]
  );
  if (result.rows.length === 0) {
    throw new Error("User not found");
  }
  return result.rows[0];
};

export const userServices = {
  getUser,
  updateUser,
  deleteUser,
};
