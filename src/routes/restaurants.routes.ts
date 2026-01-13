import { Router } from "express";
import { getProfile, login } from "../controllers/index";
import { authenticationMiddleware } from "../middlewares/index";

const router = Router();

router.post("/login", login)
router.get("/profile", authenticationMiddleware, getProfile)

export { router as RestaurantRoute };