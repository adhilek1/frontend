import express from "express";
import { requireAdmin, requireAuth } from "../middleware.js";
import { OfficialResult, Team } from "../models/Tournament.js";

const router = express.Router();

router.use(requireAuth, requireAdmin);

router.get("/teams", async (_req, res, next) => {
  try {
    res.json({ teams: await Team.find().sort({ group: 1, name: 1 }) });
  } catch (error) {
    next(error);
  }
});

router.put("/teams/:teamId", async (req, res, next) => {
  try {
    const team = await Team.findOneAndUpdate({ teamId: req.params.teamId }, req.body, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true
    });
    res.json({ team });
  } catch (error) {
    next(error);
  }
});

router.put("/results/:matchId", async (req, res, next) => {
  try {
    const result = await OfficialResult.findOneAndUpdate({ matchId: req.params.matchId }, req.body, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true
    });
    res.json({ result });
  } catch (error) {
    next(error);
  }
});

router.get("/analytics", async (_req, res, next) => {
  try {
    res.json({
      activeUsers: 0,
      savedPredictions: 0,
      publicShares: 0,
      note: "Connect aggregation pipelines after live prediction traffic begins."
    });
  } catch (error) {
    next(error);
  }
});

export default router;
