import { Router } from "express";
import { registerPlayer } from "../controllers/registration.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { registerPlayerSchema } from "../validators/registration.validator.js";

const router = Router();

router.post(
  "/:id/register",
  validate(registerPlayerSchema),
  registerPlayer
);

export default router;