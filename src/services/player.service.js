import prisma from "../config/prisma.js";
import ConflictError from "../errors/ConflictError.js";

export async function createPlayer(playerData) {
  const { name, email, country } = playerData;

  // Check if email already exists
  const existingPlayer = await prisma.player.findUnique({
    where: {
      email,
    },
  });

  if (existingPlayer) {
  throw new ConflictError("Player with this email already exists.");
}

  // Create player
  const player = await prisma.player.create({
    data: {
      name,
      email,
      country,
    },
  });

  return player;
}