import {Router} from "express";
import { isAuthenticated } from "../../middlewares/isAuthenticated.js";
import { authorized } from "../../middlewares/isAuthorized.js";
import asyncHandler from "../../utils/asyncHandler.js";
import { Addmenu, GetAllCategory } from "./menu.controller.js";

const router = Router();


router.get("/get-menus", asyncHandler(GetAllCategory));
router.post("/admin/add-menu", isAuthenticated, authorized('employee'), asyncHandler(Addmenu));

export default router;
