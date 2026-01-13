import { Router } from "express";
import { getProfile, login, updateCoverImages, updateProfile, updateServiceAvailability } from "../controllers/index";
import { authenticationMiddleware } from "../middlewares/index";

const router = Router();

router.post("/login", login)
router.get("/profile", authenticationMiddleware, getProfile)
router.patch("/profile", authenticationMiddleware, updateProfile)
router.patch("/profile/service-available", authenticationMiddleware, updateServiceAvailability)
router.patch("/profile/cover-images", authenticationMiddleware, updateCoverImages)

export { router as RestaurantRoute };