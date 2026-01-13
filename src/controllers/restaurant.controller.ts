import type { NextFunction, Request, Response } from "express";
import type { loginInputs } from "../dto/index";
import { isValidPassword, generateSignature, sanitizeRestaurant } from "../utility/index";
import { prisma } from "../prisma/client";

export const login = async (req: Request, res: Response, next: NextFunction) : Promise <any> => {
    try{
        const { email, password } = req.body as loginInputs
        const restaurant = await prisma.restaurant.findUnique({
            where: {email}
        });
        if(!restaurant){
            return res.jsonError("Invalid credentials", 401);
        }
        const isPasswordMatch = await isValidPassword(password, restaurant.password, restaurant.salt);
        if(!isPasswordMatch){
            return res.jsonError("Invalid credentials", 401);
        }
        const token = generateSignature({
            id: restaurant.id, 
            name: restaurant.name, 
            ownerName: restaurant.ownerName,
            email: restaurant.email,
            foodTypes: restaurant.foodTypes
        });
        res.jsonSuccess(token);

    } catch (error) {
        next(error);
    }
};

export const getProfile = async (req: Request, res: Response, next: NextFunction) : Promise <any> => {
    try{

        if(!req.user){
            return res.jsonError("Access unauthorized", 403);
        }
        const restaurant = await prisma.restaurant.findUnique({
            where: {id: req.user.id}
        })
        if(!restaurant){
            return res.jsonError("Restaurant not found", 404);
        }
        res.jsonSuccess(sanitizeRestaurant(restaurant));
    } catch (error) {
        next(error);
    }
};
