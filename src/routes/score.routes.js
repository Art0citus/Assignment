import { Router } from "express";
import { submitScore } from "../controllers/score.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { submitScoreSchema } from "../validators/score.validator.js";

const router = Router();

router.post(
  "/:id/score",
  validate(submitScoreSchema),
  submitScore
);

export default router;