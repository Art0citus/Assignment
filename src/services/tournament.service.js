import prisma from "../config/prisma.js";

export async function createTournament(tournamentData) {
  const tournament = await prisma.tournament.create({
    data: tournamentData,
  });

  return tournament;
}