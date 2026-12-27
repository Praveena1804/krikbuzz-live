import { model, Schema } from "mongoose";

const ballEventSchema = new Schema(
  {
    matchId: {
      type: Schema.Types.ObjectId,
      ref: "Match",
      required: true,
    },
    seq: {
      type: Number,
      required: true,
      min: 1,
    },
    inningsNumber: {
      type: Number,
      required: true,
      min: 1,
      max: 4,
    },
    over: {
      type: Number,
      required: true,
      min: 0,
    },
    ball: {
      type: Number,
      required: true,
      min: 1,
    },
    legalDelivery: {
      type: Boolean,
      required: true,
      default: true,
    },
    extraType: {
      type: String,
      enum: ["none", "wide", "no_ball", "bye", "leg_bye", "penalty"],
      default: "none",
      required: true,
    },
    batter: {
      type: String,
      required: true,
      trim: true,
    },
    bowler: {
      type: String,
      required: true,
      trim: true,
    },
    batterRuns: {
      type: Number,
      required: true,
      min: 0,
    },
    extras: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    totalRuns: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: function (
          this: { batterRuns?: number; extras?: number },
          totalRuns: number,
        ) {
          return totalRuns === (this.batterRuns ?? 0) + (this.extras ?? 0);
        },
        message: "totalRuns must equal batterRuns plus extras.",
      },
    },
    isWicket: {
      type: Boolean,
      required: true,
      default: false,
    },
    dismissalType: {
      type: String,
      trim: true,
    },
    commentary: {
      status: {
        type: String,
        enum: ["not_requested", "pending", "ready", "failed"],
        default: "not_requested",
        required: true,
      },
      text: {
        type: String,
        trim: true,
      },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

ballEventSchema.index({ matchId: 1, seq: 1 }, { unique: true });
ballEventSchema.index(
  { matchId: 1, inningsNumber: 1, over: 1, ball: 1 },
);

export const BallEventModel = model("BallEvent", ballEventSchema);
