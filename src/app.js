import express from "express";
import playerRoutes from "./routes/player.routes.js";
import tournamentRoutes from "./routes/tournament.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import registrationRoutes from "./routes/registration.routes.js";
import leaderboardRoutes from "./routes/leaderboard.routes.js";

const app = express();

app.use(express.json());

app.use("/players", playerRoutes);
app.use("/tournaments", tournamentRoutes);
app.use("/tournaments", registrationRoutes);
app.use("/tournaments", scoreRoutes);
app.use("/tournaments", leaderboardRoutes);

// Always last
app.use(errorHandler);

export default app;