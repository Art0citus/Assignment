import * as registrationService from "../services/registration.service.js";

export async function registerPlayer(req, res, next) {
  try {
    const tournamentId = Number(req.params.id);
    const { playerId } = req.body;

    const registration = await registrationService.registerPlayer(
      tournamentId,
      playerId
    );

    return res.status(201).json({
      success: true,
      data: registration,
    });
  } catch (error) {
    next(error);
  }
}