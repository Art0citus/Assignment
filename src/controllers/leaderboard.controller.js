import * as leaderboardService from "../services/leaderboard.service.js";

export async function getLeaderboard(req, res, next) {
  try {
    const tournamentId = Number(req.params.id);

    const leaderboard =
      await leaderboardService.getLeaderboard(
        tournamentId
      );

    return res.json({
      success: true,
      data: leaderboard,
    });

  } catch (error) {
    next(error);
  }
}

export async function getPlayerRank(req, res, next) {
  try {
    const tournamentId = Number(req.params.id);
    const playerId = Number(req.params.playerId);

    const player =
      await leaderboardService.getPlayerRank(
        tournamentId,
        playerId
      );

    return res.json({
      success: true,
      data: player,
    });

  } catch (error) {
    next(error);
  }
}