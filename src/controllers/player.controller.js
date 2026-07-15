import * as playerService from "../services/player.service.js";

export async function createPlayer(req, res, next) {
  try {
    const player = await playerService.createPlayer(req.body);

    return res.status(201).json({
      success: true,
      data: player,
    });
  } catch (error) {
    next(error);
  }
}
