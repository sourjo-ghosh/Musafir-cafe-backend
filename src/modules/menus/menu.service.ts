import ApiError from '../../utils/ApiError.js';
import {createCategory, getAllCategory, isAlreadyExist} from '../menus/menu.repository.js'

export const addCategory = async (category_name: string, display_order:number) =>{
    const isAllreadyExistService = await isAlreadyExist(category_name);
    if(isAllreadyExistService){
        throw new ApiError(409, "Category already exists")
    }
    try {
        const data = await createCategory(category_name.trim(), display_order)
        return data;
    } catch (error) {
        // The unique index is the final guard against simultaneous duplicate requests.
        if (typeof error === 'object' && error !== null && 'code' in error && error.code === '23505') {
            throw new ApiError(409, "Category already exists")
        }
        throw error;
    }
}

export const getAllCategoryService = async () =>{
    const data = await getAllCategory();
    return data;
}

