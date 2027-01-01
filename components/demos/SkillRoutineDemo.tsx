"use client";
import { GUITARIST, MakePerfect, type Route } from "./makePerfectScreens";

// Set what to track for each exercise, add more, put them in order, then run it.
const START: Route[] = [{ screen: "routines" }, { screen: "builder", id: "warmup" }];

export default function SkillRoutineDemo() {
  return <MakePerfect label="Demo: build a repeatable routine" seed={GUITARIST} start={START} />;
}
