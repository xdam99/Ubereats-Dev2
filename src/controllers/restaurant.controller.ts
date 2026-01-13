import type { NextFunction, Request, Response } from "express";
import type { EditRestaurantInputs, loginInputs } from "../dto/index";
import { isValidPassword, generateSignature, sanitizeRestaurant } from "../utility/index";
import { prisma } from "../prisma/client";
import { uploadImageMiddleware, uploadImagesMiddleware } from "../middlewares/index";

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

export const updateProfile = async (req: Request, res: Response, next: NextFunction) : Promise <void> => {
    try{
        const {id} = req.user!;
        const {name, ownerName, address, phone, foodTypes} = req.body as EditRestaurantInputs;

        const restaurant = await prisma.restaurant.update({
            where: {id},
            data: {
                name,
                ownerName,
                address,
                phone,
                foodTypes
            }
        })

        if(!restaurant){
            return res.jsonError("Restaurant not found", 404);
        }

        res.jsonSuccess(sanitizeRestaurant(restaurant));
    } catch (error) {
        next(error);
    }
};


export const updateServiceAvailability = async (req: Request, res: Response, next: NextFunction) : Promise <any> => {
    try{
        const {id} = req.user!;
        const restaurant = await prisma.restaurant.findUnique({
            where: {id}
        })

        if(!restaurant){
            return res.jsonError("Restaurant not found", 404);
        }

        const updatedRestaurant = await prisma.restaurant.update({
            where: {id},
            data: { serviceAvailable: !restaurant.serviceAvailable }
        })

        res.jsonSuccess(sanitizeRestaurant(updatedRestaurant));

    } catch (error) {
        next(error);
    }
};

export const updateCoverImages = [uploadImagesMiddleware,
    async (
        req: Request, 
        res: Response, 
        next: NextFunction
    ) : Promise <void> => {
    try{
        const {id} = req.user!;
        const restaurant = await prisma.restaurant.findUnique({
            where: {id},
        });

        if(!restaurant){
            return res.jsonError("Restaurant not found", 404);
        }

        const files = req.files as Express.Multer.File[] || [];
        const images = files.map(file => file.filename);

        restaurant.coverImages.push(...images);

        const updatedRestaurant = await prisma.restaurant.update({
            where: {id},
            data: { coverImages: restaurant.coverImages }
        })

        res.jsonSuccess(sanitizeRestaurant(updatedRestaurant));

    } catch (error) {
        next(error);
    }
}];