import { pool } from "../../config/Db";
import bcrypt from "bcryptjs";
import IUserPayload from "./auth.types";
import jwt from "jsonwebtoken";
import config from "../../config/config";

const createUser = async (payload: IUserPayload) => {
  const { name, email, password, phone, role } = payload;
  if (!password || password.length < 6) {
    throw new Error("Password must be at least 6 characters long");
  }
  const normalEmail = email.toLowerCase();
  const hashPassword = await bcrypt.hash(password as string, 10);
  const result = await pool.query(
    `
      INSERT INTO users(name, email, password, phone, role) VALUES($1, $2, $3, $4, $5) RETURNING id, name, email, phone, role`,
    [name, normalEmail, hashPassword, phone, role]
  );
  return result;
};

const loginUser = async (email: string, password: string) => {
  const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [
    email.toLowerCase(),
  ]);

  if (result.rows.length === 0) {
    throw new Error("Invalid email or password");
  }

  const user = result.rows[0];

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    throw new Error("Invalid email or password");
  }
  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
      email: user.email,
    },
    config.jwt_secret as string,
    {
      expiresIn: "1d",
    }
  );
  delete user.password;

  return {
    token,
    user,
  };
};

export const authServices = {
  createUser,
  loginUser,
};
