"use client";
import { finished, Outside, TODAY, uid } from "./makePerfectKit";
import { MakePerfect, sessionFrom, TWO_SKILLS, type App, type Route } from "./makePerfectScreens";

// Guitar starts at 19 sessions, one short of Bronze.
const START: Route[] = [{ screen: "progress" }];

function practice(app: App) {
  const warmup = app.data.routines.find((r) => r.id === "warmup");
  if (warmup?.entries.length) app.finish(sessionFrom(uid("session"), warmup, TODAY, { 2: { hits: 19 } }));
}

export default function SkillProgressDemo() {
  return (
    <MakePerfect
      label="Demo: progress that earns its meaning"
      seed={TWO_SKILLS}
      start={START}
      outside={(app) => (app.route.screen === "complete" ? <Outside onClick={() => app.go({ screen: "progress" })}>See it in Progress</Outside>
        : finished(app.data).length < 30 && <Outside onClick={() => practice(app)}>Finish a guitar session</Outside>)}
    />
  );
}
