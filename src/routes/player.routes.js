import { Router } from "express";
import { createPlayer } from "../controllers/player.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { createPlayerSchema } from "../validators/player.validator.js";

const router = Router();

router.post(
  "/",
  validate(createPlayerSchema),
  createPlayer
);

export default router;