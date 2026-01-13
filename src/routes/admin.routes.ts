import { Router } from "express";
import { registerRestaurant, getRestaurants, getRestaurantById } from "../controllers/index";

const router = Router();

router.post("/restaurants", registerRestaurant)
router.get("/restaurants", getRestaurants)
router.get("/restaurants/:id", getRestaurantById)

export { router as AdminRoute };
