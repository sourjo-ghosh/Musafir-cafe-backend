import bcrypt from "bcrypt";
import ApiError from "../../utils/ApiError.js";
import { createUser, getUserByEmail, getAllUserRepo, getCurrentUserRepo } from "./user.repository.js";


export const registerUser = async (
  first_name: string,
  last_name: string,
  email: string,
  password: string,
  phone_number: string,
  address: string,
) => {
  const existingUser = await getUserByEmail(email);
  if (existingUser) {
    throw new ApiError(400, "Email already registered, Please login or use a different email");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const newUser = await createUser(
    first_name,
    last_name,
    email,
    passwordHash,
    phone_number,
    address,
  );
  return newUser;
};

export const loginUser = async (
  email:string,
  password: string
) => {
  const user = await getUserByEmail(email);
  if(!user){
    throw new ApiError(404, "User Not Found");
  }
  const isPasswordMatch = await bcrypt.compare(password, user.password_hash)

  if(!isPasswordMatch){
    throw new ApiError(401, "Invalid credentials");
  }
  const {password_hash, ...withoutPassword} = user;
  return withoutPassword;
}

export const getAllUserService = async (): Promise<any[]>=>{
  const data = await getAllUserRepo();
  return data;
}

export const getCurrentUserService = async (userId: number): Promise<any>=>{
  const data = await getCurrentUserRepo(userId);
  return data;
}