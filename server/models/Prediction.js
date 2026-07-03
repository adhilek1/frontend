import mongoose from "mongoose";

const scoreSchema = new mongoose.Schema(
  {
    matchId: { type: String, required: true },
    homeScore: { type: Number, min: 0 },
    awayScore: { type: Number, min: 0 },
    penaltyWinnerId: String
  },
  { _id: false }
);

const predictionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    slug: { type: String, unique: true, sparse: true, index: true },
    groupScores: [scoreSchema],
    knockoutScores: [scoreSchema],
    championId: { type: String, index: true },
    isPublic: { type: Boolean, default: false, index: true },
    lockedAt: Date
  },
  { timestamps: true }
);

predictionSchema.index({ userId: 1, updatedAt: -1 });

export default mongoose.model("Prediction", predictionSchema);
