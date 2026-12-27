import assert from "node:assert/strict";
import test from "node:test";
import mongoose from "mongoose";
import { BallEventModel } from "../src/models/ball-event.model";
import { MatchModel } from "../src/models/match.model";
import { UserModel } from "../src/models/user.model";

test("user normalizes email, defaults to fan, and excludes password hash from queries", async () => {
  const user = new UserModel({
    email: " Fan@example.com ",
    displayName: "Fan",
    passwordHash: "hashed-password",
  });

  assert.equal(user.email, "fan@example.com");
  assert.equal(user.role, "fan");
  assert.equal(UserModel.schema.path("passwordHash").options.select, false);
  await user.validate();
});

test("match requires two teams with different codes", async () => {
  const match = new MatchModel({
    title: "Final",
    teams: [
      { name: "North", code: "NOR" },
      { name: "North XI", code: "NOR" },
    ],
  });

  await assert.rejects(match.validate(), (error: unknown) => {
    assert.ok(error instanceof mongoose.Error.ValidationError);
    assert.match(error.errors.teams.message, /two teams/i);
    return true;
  });
});

test("ball event rejects a total that does not equal batter runs plus extras", async () => {
  const event = new BallEventModel({
    matchId: "507f1f77bcf86cd799439011",
    seq: 1,
    inningsNumber: 1,
    over: 0,
    ball: 1,
    batter: "Batter",
    bowler: "Bowler",
    batterRuns: 4,
    extras: 1,
    totalRuns: 4,
  });

  await assert.rejects(event.validate(), (error: unknown) => {
    assert.ok(error instanceof mongoose.Error.ValidationError);
    assert.match(error.errors.totalRuns.message, /batterRuns plus extras/i);
    return true;
  });
});
