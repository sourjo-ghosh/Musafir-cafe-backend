import type { Request, Response } from "express";
import { registerUser } from "./user.service.js";

export const register = async (req: Request, res: Response) => {
  const {
    first_name,
    last_name,
    email,
    password,
    phone_number,
    address,
  } = req.body;
  const newUser = await registerUser(
    first_name,
    last_name,
    email,
    password,
    phone_number,
    address,
  );
  res.status(201).json({ success: true, data: newUser });
};

// {
//     "first_name": "Tanvir",
//     "last_name": "Ahmed",
//     "email": "tanvir.ahmed01@example.com",
//     "password": "Password@123",
//     "phone_number": "01711000001",
//     "address": "House 12, Road 5, Dhanmondi, Dhaka"
// }
