import { model, Schema } from "mongoose";

const predictionSchema = new Schema(
  {
    matchId: {
      type: Schema.Types.ObjectId,
      ref: "Match",
      required: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["winner", "top_scorer", "next_ball"],
      required: true,
    },
    selection: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "correct", "incorrect", "void"],
      default: "pending",
      required: true,
    },
    pointsAwarded: {
      type: Number,
      min: 0,
      default: 0,
      required: true,
    },
    submittedAt: {
      type: Date,
      default: Date.now,
      required: true,
    },
    resolvedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

predictionSchema.index(
  { matchId: 1, userId: 1, type: 1 },
  { unique: true },
);
predictionSchema.index({ matchId: 1, status: 1 });

export const PredictionModel = model("Prediction", predictionSchema);
