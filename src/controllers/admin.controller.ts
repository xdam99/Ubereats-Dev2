import type { Request, Response, NextFunction } from "express";
import { prisma } from "../prisma/client";
import type { CreateRestaurantInputs } from "../dto/index";
import { generateSalt, hashPassword } from "../utility/index";
import { sanitizeRestaurant } from "../utility/index";

export const registerRestaurant = async (req: Request, res: Response, next: NextFunction): Promise <any> => {
    try {
        const body = req.body as CreateRestaurantInputs;
        const existingRestaurant = await prisma.restaurant.findUnique({
            where: {email: body.email}
        });
        
        if(existingRestaurant){
            return res.jsonError(`Email ${body.email} already exists`, 400)
        }

        const salt = await generateSalt(body.password);
        const hashedPassword = await hashPassword(body.password, salt);

        const restaurant = await prisma.restaurant.create({
            data: {...body, salt: salt, password: hashedPassword}
        })
        res.jsonSuccess(sanitizeRestaurant(restaurant));
    } catch (error) {
        next(error);
    }
};

export const getRestaurants = async (req: Request, res: Response, next: NextFunction) : Promise <any> => {
    try{
        const restaurants = await prisma.restaurant.findMany();
        if(!restaurants){
            return res.jsonError("No restaurant found", 404);
        }
        res.jsonSuccess(restaurants.map(sanitizeRestaurant));
    } catch (error) {
        next(error);
    }
};

export const getRestaurantById = async (req: Request, res: Response, next: NextFunction) : Promise <any> => {
    try{
        const { id } = req.params;
        const restaurant = await prisma.restaurant.findUnique({
            where: {id}
        });
        if(!restaurant){
            return res.jsonError("No restaurant found", 404);
        }
        res.jsonSuccess(sanitizeRestaurant(restaurant));
    } catch (error) {
        next(error);
    }
};