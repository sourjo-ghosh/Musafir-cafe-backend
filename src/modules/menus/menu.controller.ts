import type { Request, Response } from "express";
import ApiError from "../../utils/ApiError.js";
import { addCategory, getAllCategoryService } from "./menu.service.js";

export const Addmenu = async (req: Request, res: Response) => {
    const {category_name, display_order} = req.body;
    if(!category_name || display_order === undefined || display_order === null){
        throw new ApiError(400, "All fields are required")
    }
    const newCategory = await addCategory(category_name, display_order);
    return res.status(200).json({
        success: true,
        data: newCategory
    })
};

export const GetAllCategory = async (req: Request, res: Response) => {
    const allCategory = await getAllCategoryService();
    return res.status(200).json({
        success: true,
        data: allCategory
    })
}
