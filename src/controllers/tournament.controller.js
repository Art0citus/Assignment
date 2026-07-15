import * as tournamentService from "../services/tournament.service.js";

export async function createTournament(req, res, next) {
  try {
    const tournament = await tournamentService.createTournament(req.body);

    return res.status(201).json({
      success: true,
      data: tournament,
    });
  } catch (error) {
    next(error);
  }
}