import pool from "../../config/db.js";

export const createUser = async (
  first_name: string,
  last_name: string,
  email: string,
  password: string,
  phone_number: string,
  address: string,
) => {
  const result = await pool.query(
    `INSERT INTO users (first_name, last_name, email, password_hash, phone_number, address)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING user_id, first_name, last_name, email`,
    [first_name, last_name, email, password, phone_number, address],
  );
  return result.rows[0];
};

export const getUserByEmail = async (email: string) => {
  const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [
    email,
  ]);
  return result.rows[0];
};

// {
//     "first_name": "Tanvir",
//     "last_name": "Ahmed",
//     "email": "tanvir.ahmed01@example.com",
//     "password": "Password@123",
//     "phone_number": "01711000001",
//     "address": "House 12, Road 5, Dhanmondi, Dhaka"
// }