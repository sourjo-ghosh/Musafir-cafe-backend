import type { Request, Response, NextFunction } from "express";
import ApiError from "../utils/ApiError.js";


export const isAuthenticated = (req:Request, res:Response, next: NextFunction)=>{
    if(!req.session || !req.session.userId){
        throw new ApiError(401, "Unauthorized! Please login first")
    }
    next()
}