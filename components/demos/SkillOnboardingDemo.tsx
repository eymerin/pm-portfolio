"use client";
import { MakePerfect, NOTHING, type Route } from "./makePerfectScreens";

// A new user's setup: pick a skill, pick days, start.
const START: Route[] = [{ screen: "welcome" }];

export default function SkillOnboardingDemo() {
  return <MakePerfect label="Demo: set up in under two minutes" seed={NOTHING} start={START} />;
}
