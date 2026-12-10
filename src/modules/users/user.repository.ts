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
  const result = await pool.query(
    `SELECT user_id, role, email, password_hash FROM users WHERE email = $1`,
    [email],
  );
  return result.rows[0];
};


export const getAllUserRepo = async ()=>{
  const results = await pool.query(
    `SELECT first_name, last_name, email, role, phone_number, address, created_at FROM users`
  )
  return results.rows;
}


export const getCurrentUserRepo = async (userId: number)=>{
  const result = await pool.query(`
    SELECT user_id, first_name, last_name, email, role, phone_number, address, created_at FROM users WHERE user_id = $1`,
    [userId]
  );
  return result.rows[0];
}