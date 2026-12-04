import { describe, expect, test } from "bun:test";
import { trainingHours } from "./training-hours";

describe("Training schedule", () => {
  test("Wednesday training runs from 14:00 to 16:00", () => {
    expect(trainingHours.find(({ day }) => day === "Mercredi")).toEqual({
      day: "Mercredi", start: "14h00", end: "16h00",
    });
  });

  test("Saturday training runs from 15:00 to 17:00", () => {
    expect(trainingHours.find(({ day }) => day === "Samedi")).toEqual({
      day: "Samedi", start: "15h00", end: "17h00",
    });
  });
});