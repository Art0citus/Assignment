import * as scoreService from "../services/score.service.js";

export async function submitScore(req, res, next) {
  try {
    const tournamentId = Number(req.params.id);
    const { playerId, score } = req.body;

    const result = await scoreService.submitScore(
      tournamentId,
      playerId,
      score
    );

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
}