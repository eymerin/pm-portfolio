"use client";
import { GUITARIST, MakePerfect, type Route } from "./makePerfectScreens";

// From Today, through a session, to finished, and back to a Today that has changed.
const START: Route[] = [{ screen: "home" }];

export default function SkillDashboardDemo() {
  return <MakePerfect label="Demo: the complete practice loop" seed={GUITARIST} start={START} />;
}
