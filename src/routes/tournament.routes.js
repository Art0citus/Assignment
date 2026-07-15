import { Router } from "express";
import { createTournament } from "../controllers/tournament.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { createTournamentSchema } from "../validators/tournament.validator.js";

const router = Router();

router.post(
  "/",
  validate(createTournamentSchema),
  createTournament
);

export default router;