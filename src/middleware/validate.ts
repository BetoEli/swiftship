import { validationResult, ValidationChain, FieldValidationError } from "express-validator";
import type { Request, Response, NextFunction } from "express";
import app from "../app";


export const validate = (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array().map(err => ({
                field: (err as FieldValidationError).path, // err.path makes an error but works
                message: err.msg
            }))
        });
    }
    next();
};
