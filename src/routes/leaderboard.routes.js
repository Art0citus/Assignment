import { Router } from "express";

import {
  getLeaderboard,
  getPlayerRank,
} from "../controllers/leaderboard.controller.js";

const router = Router();

router.get(
  "/:id/leaderboard",
  getLeaderboard
);

router.get(
  "/:id/player/:playerId",
  getPlayerRank
);

export default router;