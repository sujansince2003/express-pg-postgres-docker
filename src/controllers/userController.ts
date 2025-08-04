import { NextFunction, Response, Request } from "express"
import { createUserService, deleteUserService, getAllUsersService, getUserByIdService, updateUserService } from "../models/userModels";
const handleResponse = (res: Response, status: number, message: string, data: any = null): void => {
    res.status(status).json({
        status,
        message,
        data
    })
}


export const createUser = async (req: Request, res: Response, next: NextFunction) => {
    const { name, email } = req.body;
    try {
        const newUser = await createUserService(name, email)
        handleResponse(res, 201, "user created", newUser);

    } catch (error) {
        next(error)

    }

}


export const getAllUsers = async (req: Request, res: Response, next: NextFunction) => {

    try {
        const allUsers = await getAllUsersService()
        handleResponse(res, 200, "All users fetched", allUsers);

    } catch (error) {
        next(error)

    }

}


export const getUserById = async (req: Request, res: Response, next: NextFunction) => {

    const id = req.params.id
    try {
        const userData = await getUserByIdService(id)
        if (!userData) return handleResponse(res, 404, "user not found")
        handleResponse(res, 200, "user data fetched", userData);

    } catch (error) {
        next(error)

    }

}


export const updateUser = async (req: Request, res: Response, next: NextFunction) => {

    const id = req.params.id;
    const { name, email } = req.body;
    try {
        const userData = await updateUserService(id, name, email)
        if (!userData) return handleResponse(res, 404, "user not found")
        handleResponse(res, 200, "user data updated", userData);

    } catch (error) {
        next(error)

    }

}


export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {

    const id = req.params.id;

    try {
        const userData = await deleteUserService(id)
        if (!userData) return handleResponse(res, 404, "user not found")
        handleResponse(res, 200, "user data deleted", userData);

    } catch (error) {
        next(error)

    }

}