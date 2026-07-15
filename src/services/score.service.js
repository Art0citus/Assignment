import prisma from "../config/prisma.js";
import NotFoundError from "../errors/NotFoundError.js";
import ConflictError from "../errors/ConflictError.js";

export async function submitScore(
  tournamentId,
  playerId,
  score
) {
  const tournament = await prisma.tournament.findUnique({
    where: { id: tournamentId },
  });

  if (!tournament) {
    throw new NotFoundError("Tournament not found.");
  }

  const player = await prisma.player.findUnique({
    where: { id: playerId },
  });

  if (!player) {
    throw new NotFoundError("Player not found.");
  }

  const registration =
    await prisma.registration.findUnique({
      where: {
        playerId_tournamentId: {
          playerId,
          tournamentId,
        },
      },
    });

  if (!registration) {
    throw new ConflictError(
      "Player is not registered."
    );
  }

  const savedScore = await prisma.score.upsert({
    where: {
      playerId_tournamentId: {
        playerId,
        tournamentId,
      },
    },

    update: {
      score,
    },

    create: {
      playerId,
      tournamentId,
      score,
    },
  });

  return savedScore;
}