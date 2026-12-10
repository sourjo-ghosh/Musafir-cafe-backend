import { Router } from "express";
import asyncHandler from "../../utils/asyncHandler.js";
import { getAllUsers, getCurrentUser, logout, register } from "./user.controller.js";
import { login } from "./user.controller.js";
import { authorized } from "../../middlewares/isAuthorized.js";
import { isAuthenticated } from "../../middlewares/isAuthenticated.js";

const router = Router();

router.post("/register", asyncHandler(register));
router.post("/login", asyncHandler(login));
router.post("/logout", logout)
router.post("/all-users", isAuthenticated, authorized('employee'), asyncHandler(getAllUsers))
router.get("/me", getCurrentUser)
export default router;
