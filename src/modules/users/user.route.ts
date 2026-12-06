import { Router } from "express";
import asyncHandler from "../../utils/asyncHandler.js";
import { logout, register } from "./user.controller.js";
import { login } from "./user.controller.js";

const router = Router();

router.post("/register", asyncHandler(register));
router.post("/login", asyncHandler(login));
router.post("/logout", logout)
export default router;
