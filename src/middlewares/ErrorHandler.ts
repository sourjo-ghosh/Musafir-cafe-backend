import type {Request, Response, NextFunction} from 'express';
import ApiError from '../utils/ApiError.js';

const ErrorHandler= (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if(err instanceof ApiError){
        return res.status(err.statusCode).json({
            success: false,
            massage: err.message
        })
    }
    console.error(err)
    return res.status(500).json({
        success: false,
        massage: 'Internal Server Error'
    })
}

export default ErrorHandler;