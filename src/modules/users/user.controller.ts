import type { Request, Response } from "express";
import { loginUser, registerUser, getAllUserService, getCurrentUserService } from "./user.service.js";
import ApiError from "../../utils/ApiError.js";

export const register = async (req: Request, res:Response) => {
  const { first_name, last_name, email, password, phone_number, address } =
    req.body;
  if (
    !first_name ||
    !last_name ||
    !email ||
    !password ||
    !phone_number ||
    !address
  ) {
    throw new ApiError(400, "Missing required fields");
  }

  const newUser = await registerUser(
    first_name,
    last_name,
    email,
    password,
    phone_number,
    address,
  );
  req.session.userId = newUser.user_id;
  req.session.role = newUser.role;
  return res.status(201).json({ success: true, data: newUser });
};

export const login = async (req: Request, res:Response) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    throw new ApiError(400, "Missing required fields");
  }
  const user = await loginUser(email, password);

  req.session.userId = user.user_id;
  req.session.role = user.role;
  return res.status(200).json({
    success: true,
    data: user,
  });
};


export const logout = async (req: Request, res:Response)=>{
  req.session.destroy((err)=>{
    if(err){
      return res.status(500).json({ success: false, message: "Logout failed" });
    }
    res.clearCookie('connect.sid')
    res.status(200).json({ success: true, message: "Logged out successfully" });
  })
}

export const getAllUsers = async (req: Request, res:Response)=>{

  const allUsers = await getAllUserService()
  return res.status(200).json({
    success: true,
    data: allUsers
  })
  
}

export const getCurrentUser = async (req: Request, res: Response)=>{
  if(!req.session.userId){
    return res.status(401).json({ user: null })
  }
  const user = await getCurrentUserService(req.session.userId)
  if(!user){
    return res.status(404).json({ user: null })
  }
  return res.status(200).json({ user })
}

