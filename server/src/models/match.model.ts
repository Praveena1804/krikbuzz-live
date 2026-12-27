import { model, Schema } from "mongoose";

const teamSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    code: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      minlength: 2,
      maxlength: 5,
    },
  },
  { _id: false },
);

const batterScoreSchema = new Schema(
  {
    playerId: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    runs: {
      type: Number,
      min: 0,
      default: 0,
    },
    balls: {
      type: Number,
      min: 0,
      default: 0,
    },
    fours: {
      type: Number,
      min: 0,
      default: 0,
    },
    sixes: {
      type: Number,
      min: 0,
      default: 0,
    },
    dismissal: {
      type: String,
      trim: true,
    },
  },
  { _id: false },
);

const bowlerScoreSchema = new Schema(
  {
    playerId: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    legalBalls: {
      type: Number,
      min: 0,
      default: 0,
    },
    runsConceded: {
      type: Number,
      min: 0,
      default: 0,
    },
    wickets: {
      type: Number,
      min: 0,
      default: 0,
    },
    maidens: {
      type: Number,
      min: 0,
      default: 0,
    },
  },
  { _id: false },
);

const inningsSchema = new Schema(
  {
    number: {
      type: Number,
      required: true,
      min: 1,
      max: 4,
    },
    battingTeamCode: {
      type: String,
      required: true,
      uppercase: true,
    },
    runs: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    wickets: {
      type: Number,
      required: true,
      min: 0,
      max: 10,
      default: 0,
    },
    legalBalls: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    batters: {
      type: [batterScoreSchema],
      default: [],
    },
    bowlers: {
      type: [bowlerScoreSchema],
      default: [],
    },
  },
  { _id: false },
);

const matchSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    teams: {
      type: [teamSchema],
      required: true,
      validate: {
        validator: (teams: Array<{ code: string }>) =>
          teams.length === 2 && teams[0].code !== teams[1].code,
        message: "A match must have two teams with different codes.",
      },
    },
    status: {
      type: String,
      enum: ["scheduled", "live", "innings_break", "completed", "abandoned"],
      default: "scheduled",
      required: true,
    },
    innings: {
      type: [inningsSchema],
      default: [],
    },
    currentInnings: {
      type: Number,
      min: 0,
      max: 4,
      default: 0,
    },
    latestBallSeq: {
      type: Number,
      min: 0,
      default: 0,
      required: true,
    },
    simulatorEnabled: {
      type: Boolean,
      default: false,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

matchSchema.index({ status: 1, updatedAt: -1 });

export const MatchModel = model("Match", matchSchema);
