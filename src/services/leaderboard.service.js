import prisma from "../config/prisma.js";
import NotFoundError from "../errors/NotFoundError.js";

export async function getLeaderboard(tournamentId) {
  const tournament = await prisma.tournament.findUnique({
    where: {
      id: tournamentId,
    },
  });

  if (!tournament) {
    throw new NotFoundError("Tournament not found.");
  }

  const scores = await prisma.score.findMany({
    where: {
      tournamentId,
    },

    include: {
      player: true,
    },

    orderBy: {
      score: "desc",
    },
  });

  return scores.map((entry, index) => ({
    rank: index + 1,
    playerId: entry.player.id,
    playerName: entry.player.name,
    score: entry.score,
  }));
}

export async function getPlayerRank(
  tournamentId,
  playerId
) {
  const leaderboard =
    await getLeaderboard(tournamentId);

  const player = leaderboard.find(
    (entry) => entry.playerId === playerId
  );

  if (!player) {
    throw new NotFoundError(
      "Player score not found."
    );
  }

  return player;
}