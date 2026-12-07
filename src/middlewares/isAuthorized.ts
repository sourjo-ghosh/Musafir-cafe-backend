import type {Request, Response, NextFunction } from "express"
import ApiError from "../utils/ApiError.js";

export const authorized = (...allowedRoles: string[])=>{
    return (req: Request, res: Response, next:NextFunction)=>{
        if (req.session.role === undefined || !allowedRoles.includes(req.session.role)) {
            throw new ApiError(403, "You do not have permission for this Action")
        }
        next();
    }
}