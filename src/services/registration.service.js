import prisma from "../config/prisma.js";
import NotFoundError from "../errors/NotFoundError.js";
import ConflictError from "../errors/ConflictError.js";

export async function registerPlayer(tournamentId, playerId) {
  // 1. Check tournament exists
  const tournament = await prisma.tournament.findUnique({
    where: {
      id: tournamentId,
    },
  });

  if (!tournament) {
    throw new NotFoundError("Tournament not found.");
  }

  // 2. Check player exists
  const player = await prisma.player.findUnique({
    where: {
      id: playerId,
    },
  });

  if (!player) {
    throw new NotFoundError("Player not found.");
  }

  // 3. Check duplicate registration
  const existingRegistration = await prisma.registration.findUnique({
    where: {
      playerId_tournamentId: {
        playerId,
        tournamentId,
      },
    },
  });

  if (existingRegistration) {
    throw new ConflictError("Player is already registered.");
  }

  // 4. Check tournament capacity
  const registeredPlayers = await prisma.registration.count({
    where: {
      tournamentId,
    },
  });

  if (registeredPlayers >= tournament.maxPlayers) {
    throw new ConflictError("Tournament is full.");
  }

  // 5. Register player
  const registration = await prisma.registration.create({
    data: {
      playerId,
      tournamentId,
    },
  });

  return registration;
}