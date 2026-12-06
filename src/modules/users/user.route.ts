import { Router } from "express";
import asyncHandler from "../../utils/asyncHandler.js";
import { register } from "./user.controller.js";

const router = Router();

router.post("/register", asyncHandler(register));

export default router;
