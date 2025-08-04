import { NextFunction, Response, Request } from "express";
import Joi from "joi";

const userSchema = Joi.object({
    name: Joi.string().min(2).required(),
    email: Joi.string().email().required()
})

const validateUserInput = (req: Request, res: Response, next: NextFunction) => {
    const { error } = userSchema.validate(req.body);
    if (error) {
        return res.status(400).json({
            status: 400,
            msg: error.details[0].message
        })
    }
    next()
}
export default validateUserInput