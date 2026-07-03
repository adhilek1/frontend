import mongoose from "mongoose";

const teamSchema = new mongoose.Schema(
  {
    teamId: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    group: { type: String, required: true, index: true },
    flagUrl: String,
    teamPhotoUrl: String,
    keyPlayers: [String],
    description: String
  },
  { timestamps: true }
);

const officialResultSchema = new mongoose.Schema(
  {
    matchId: { type: String, required: true, unique: true, index: true },
    homeScore: Number,
    awayScore: Number,
    penaltyWinnerId: String,
    deadline: { type: Date, index: true },
    isFinal: { type: Boolean, default: false, index: true }
  },
  { timestamps: true }
);

export const Team = mongoose.model("Team", teamSchema);
export const OfficialResult = mongoose.model("OfficialResult", officialResultSchema);
