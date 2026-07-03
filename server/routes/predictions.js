import crypto from "crypto";
import express from "express";
import { requireAuth } from "../middleware.js";
import Prediction from "../models/Prediction.js";

const router = express.Router();

router.get("/mine", requireAuth, async (req, res, next) => {
  try {
    const prediction = await Prediction.findOne({ userId: req.user.id }).sort({ updatedAt: -1 });
    res.json({ prediction });
  } catch (error) {
    next(error);
  }
});

router.post("/save", requireAuth, async (req, res, next) => {
  try {
    const payload = {
      userId: req.user.id,
      groupScores: req.body.groupScores ?? [],
      knockoutScores: req.body.knockoutScores ?? [],
      championId: req.body.championId,
      isPublic: Boolean(req.body.isPublic)
    };

    const prediction = await Prediction.findOneAndUpdate({ userId: req.user.id }, payload, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true
    });
    res.json({ prediction });
  } catch (error) {
    next(error);
  }
});

router.post("/share", requireAuth, async (req, res, next) => {
  try {
    const slug = crypto.randomBytes(8).toString("hex");
    const prediction = await Prediction.findOneAndUpdate(
      { userId: req.user.id },
      { isPublic: true, slug },
      { new: true }
    );
    res.json({ url: `${process.env.CLIENT_ORIGIN || "http://localhost:5173"}/share/${slug}`, prediction });
  } catch (error) {
    next(error);
  }
});

router.get("/public/:slug", async (req, res, next) => {
  try {
    const prediction = await Prediction.findOne({ slug: req.params.slug, isPublic: true });
    if (!prediction) return res.status(404).json({ message: "Prediction not found" });
    res.json({ prediction });
  } catch (error) {
    next(error);
  }
});

export default router;
