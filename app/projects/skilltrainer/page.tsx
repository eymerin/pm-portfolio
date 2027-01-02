import CaseStudy, {
  Changes, DecisionMap, Decisions, Demo, Fold, GapCheck, Insight, Lessons, Metrics, Model, P, Points, Priorities, Rows, Section, Src, TargetUser,
} from "@/components/case-study/kit";
import SkillRoutineDemo from "@/components/demos/SkillRoutineDemo";
import SkillDashboardDemo from "@/components/demos/SkillDashboardDemo";
import SkillOnboardingDemo from "@/components/demos/SkillOnboardingDemo";
import SkillProgressDemo from "@/components/demos/SkillProgressDemo";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  path: "/projects/skilltrainer",
  image: "makeperfect",
  title: "MakePerfect Case Study",
  description: "A PM case study: MakePerfect, a practice app for any skill. The plan is set before you start, and each exercise is saved as done, partial or skipped.",
});

// Product facts come from the SkillTrainer repo (FUNCTIONALITY.md, src/js). Recheck them there before changing one.

export default function MakePerfectCaseStudy() {
  return (
    <CaseStudy
      slug="makeperfect"
      what="A practice system for any skill, made for people who already show up and still aren't getting better."
      hook="Showing up is the part people have worked out. Improving is where they get stuck."
      built="Built solo, with working web and Android builds."
      stats={[
        { value: "74%", label: "of U.S. adults learned something for personal reasons in the past year", source: <Src id="pew">Pew, 2015 survey</Src> },
        { value: "3%", label: "roughly, Day-30 retention in education apps", source: "AppsFlyer, 2021 data" },
        { value: "$7.6B", label: "global education apps market in 2025", source: <Src id="imarc">IMARC</Src> },
      ]}
      statsLine="Plenty of people want to learn. Most learning apps lose them within a month."
      three={[
        ["Plan before you practice", "Every session runs a named routine, so what to work on is settled before you pick up the guitar."],
        ["Save what really happened", "Each exercise is saved as Done, Partial or Skipped. The log stays honest and moving on takes one tap."],
        ["Reward finished sessions", "Ranks count routines completed. Minutes on a timer earn nothing."],
      ]}
      closing="MakePerfect taught me that a general tool survives on what it refuses. Every “just for guitar” field I turned down is why it also works for a jump shot."
    >
      <Section id="problem" label="The Problem" title="People practice every week and still stall.">
        <P>
          The trouble is inside the session. With no plan, you decide what to do on the spot. Familiar exercises win, and the hard ones that would move you forward wait for next time.
        </P>
        <Points items={[
          { title: "Practice drifts", body: "You sit down to work on chord changes and play the song you already know." },
          { title: "No clear shape", body: "What comes first? For how long? When is it finished? Most people are guessing." },
          { title: "No record of what happened", body: "A full session and one with three exercises skipped look the same the next day." },
          { title: "Slow slips go unseen", body: "Without planned next to actual, you find out the habit is fading after it has faded." },
        ]} />
      </Section>

      <Section id="market" label="The Opportunity" title="Tools count your days or teach one subject. Few plan the practice itself.">
        <TargetUser
          who="Adults teaching themselves a skill, who already practice and don't have a system."
          body="They show up most weeks, and they've noticed that effort without a plan isn't turning into progress."
          traits={[
            ["Already motivated", "They practice with nobody checking on them."],
            ["They feel the problem", "They can tell their sessions aren't adding up."],
            ["Easy to find", "Music, fitness and language learners gather in active communities."],
          ]}
        />
        <Fold title="Market detail and how I checked the gap">
          <Points items={[
            { title: "Habit trackers", body: "Streaks and Loop record that you showed up. Five minutes of warmup and a 45-minute session earn the same check mark." },
            { title: "Apps for one subject", body: "Yousician and Strong each go deep on one thing. A guitarist who lifts needs two systems." },
            { title: "Timers and journals", body: "They record time and leave the structure to you." },
            { title: "Notion and spreadsheets", body: "They can do anything once you've designed it. Then there's the upkeep, on top of the practice." },
          ]} />
          <GapCheck
            mine="I practiced a skill for years, with regular sessions and real motivation, and my improvement didn't keep pace with the time. Sessions ended with no clear record and no plan for the next one."
            compared="I reviewed Streaks and Loop for habits, Yousician and Strong for single subjects, and Notion and spreadsheets for doing it yourself."
            finding="none of the tools I reviewed gave structured practice across different skills without asking you to build the system."
          />
        </Fold>
      </Section>

      <Section id="insight" label="The Insight">
        <Insight
          quote="Tracking is not the same as structure."
          body="Most tools ask what you did, after you did it. MakePerfect starts with what you're going to practice. A routine holds the exercises, the targets and the days, so the plan is waiting when you sit down."
          harder="The first session needs a quick start. The third week needs a reason."
          harderBody="Starter packs take care of the first one. By week three the novelty is gone and effort can feel unrewarded, so ranks, streaks and weekly counts are there to show that the work is adding up."
        />
        <Fold title="How that shaped the strategy">
          <Points columns={3} items={[
            { title: "Any skill", body: "You bring the knowledge of the subject and the app brings the structure. Targets sit on the routine, so an exercise can be reused." },
            { title: "Structure first", body: "A routine names the exercises, sets what to track and picks the days." },
            { title: "Things you can count", body: "Status, reps, sets and time. I cut difficulty ratings, because they're a mood more than a measurement." },
          ]} />
        </Fold>
      </Section>

      <Section id="business-case" label="Business Case" title="The app has to earn the second session.">
        <P>
          Education apps keep roughly 3% of people to Day 30 (AppsFlyer, 2021 data). My bet is that many leave because they can&apos;t see whether the effort is working.
        </P>
        <P>
          Research gives that a fair but limited push. Across 88 studies, deliberate practice accounted for about 21% of the differences between people in music and 18% in sports (<Src id="macnamara">Macnamara et al., 2014</Src>). It matters, and it&apos;s far from everything.
        </P>
        <Model
          baseline={{ value: "3%", label: "still active at Day 30", source: "AppsFlyer, education apps, 2021 data" }}
          low={{ value: "+1 point", label: "10 more people per 1,000 signups" }}
          high={{ value: "+5 points", label: "50 more people per 1,000 signups" }}
          wrong="people who finish two planned sessions in their first week leave as fast as people who finish one."
          note={<>Early return is worth watching: 69% of products that led on day-seven return also led at three months (<Src id="amplitude">Amplitude, 2025</Src>). That&apos;s a link between the two, and it says nothing about how much MakePerfect could move either.</>}
        />
        <Fold title="How each decision connects to a metric">
          <DecisionMap rows={[
            ["Routines first", "Sessions finished", "With the plan already made, there's less to stall on."],
            ["Starter packs", "Time to first session", "People reach a real session before the first burst of interest fades."],
            ["Ranks for finished routines", "Return after a month", "The reward follows the behavior worth repeating."],
            ["Second subject as the paid step", "Upgrades", "It comes up when someone wants the same thing for another skill."],
          ]} />
        </Fold>
      </Section>

      <Section id="demos" label="Interactive Demos" title="Run a practice session.">
        <P>These are the app&apos;s own phone screens and rules, on sample data. Nothing you do here is saved.</P>
        <Demo
          subtitle="The loop"
          title="From today's plan to a finished session"
          problem="Practice tools often log the effort and leave you wondering what changed."
          decision="Today offers the next routine. The session saves each exercise as Done, Partial or Skipped. At the end you see your rank and streak move."
        >
          <SkillDashboardDemo />
        </Demo>
        <Demo
          subtitle="Structure"
          title="Build a routine you can repeat"
          problem="The same exercise can be a warmup, a drill or an endurance set, with a different target each time."
          decision="Targets belong to the routine. The exercise stays reusable, and you set it up once for each way you use it."
        >
          <SkillRoutineDemo />
        </Demo>
        <Fold title="Two more demos: getting started and ranks">
          <Demo
            subtitle="Getting started"
            title="Start with a system already built"
            problem="Nobody wants to build a practice system before they've seen what it's for."
            decision="A starter pack brings the skills, exercises and routines. Your first choice is what you want to get better at."
          >
            <SkillOnboardingDemo />
          </Demo>
          <Demo
            subtitle="Ranks"
            title="Progress you had to work for"
            problem="Points for time treat a short warmup and a full session alike."
            decision="Ranks come from finished routines. Bronze takes 20, so it means something, and smaller milestones cover the wait."
          >
            <SkillProgressDemo />
          </Demo>
        </Fold>
      </Section>

      <Section id="decisions" label="Key Decisions" title="What I chose and why.">
        <Decisions items={[
          { title: "No session without a routine", body: "The plan has to exist before practice starts. That costs some setup, and starter packs are there to pay most of it.", tradeoff: "Structure vs. flexibility" },
          { title: "Targets on the routine", body: "A scale run might be counted in reps in one routine and timed in another. Keeping targets on the routine is what lets one library serve both.", tradeoff: "Reuse vs. simplicity" },
          { title: "Every exercise gets a status", body: "Done, Partial or Skipped. The main button says which one it will save, so moving on is one tap and the log is still true.", tradeoff: "Speed vs. honest data" },
          { title: "Counters for thumbs", body: "You have a guitar or a ball in your hands, so reps and sets are big buttons. Hitting the rep target moves the set count on by itself.", tradeoff: "Speed vs. precision" },
          { title: "Ranks replaced XP levels", body: "XP paid out for time. Ranks pay out for finished routines, and the first one is set high enough to feel earned.", tradeoff: "Meaning vs. quick rewards" },
          { title: "Starter packs", body: "Five ready-made packs for guitar, basketball, coding, language and fitness, or a short form for anything else.", tradeoff: "Structure vs. a quick start" },
          { title: "No account needed", body: "Everything is kept on the device, and you can back it up to a file. Connecting to the Hub, my app that gathers the day from several apps, is optional.", tradeoff: "Easy start vs. sync" },
          { title: "No fields for one subject", body: "Time, reps, sets and successful tries cover every skill. Tempo and split times were turned down.", tradeoff: "Any skill vs. depth" },
        ]} />
      </Section>

      <Section id="scope" label="Scope & Evolution" title="What the first version had, what waited, and what changed.">
        <P>Version one had to prove one loop: build a routine, run it, save what happened, come back. Everything else was delayed.</P>
        <Fold title="What was in the first version">
          <Rows items={[
            ["Routine builder", "Targets for each exercise, and the days you plan to practice."],
            ["Guided session", "Counters, timers, successful tries, and a status for each exercise."],
            ["Starter packs", "Five packs, plus a way to start from nothing."],
            ["A home screen with a next step", "An unfinished session first, then whatever is due today."],
            ["Ranks and milestones", "Bronze to Diamond for each subject, from finished routines."],
            ["Everything on the device", "No account, so nothing stands between installing and practicing."],
          ]} />
        </Fold>
        <Fold title="What I left out of it">
          <Rows items={[
            ["Phone notifications", "The app shows a daily reminder while it's open. Reaching people when it's closed is next."],
            ["Accounts and sync", "Worth it once people have a history they'd hate to lose."],
            ["Shared starter packs", "They need accounts, and the version for one person has to work first."],
            ["Coaches and friends", "A second audience with different needs."],
          ]} />
        </Fold>
        <Changes items={[
          ["Named routines became the center", "I first planned for the app to generate sessions from how often you practice. Using it, I found I wanted to choose what I worked on. Named routines replaced the generator."],
          ["Counters replaced typing", "I assumed number fields would be fine. Running real sessions made the keyboard feel wrong, so big counters took its place."],
          ["Fields for one subject were ruled out for good", "I had kept them as a “maybe later.” Then I saw that each one would make the app worse for every other skill."],
        ]} />
      </Section>

      <Section id="metrics" label="Measuring Success" title="What I'd measure and why it matters.">
        <P>
          There&apos;s no data from other users yet, so there are no results to report. The first number I&apos;d watch is how many people finish a second planned session in their first week.
        </P>
        <P>My hypothesis: a plan made ahead of time, and progress you can see, bring people back to practice.</P>
        <Fold title="All the metrics I'd watch">
          <Metrics groups={[
            { category: "Activation", metrics: [
              ["Setup finished", "Without a routine there's no session, so a drop here hides everything after it."],
              ["First session within a day of installing", "A long gap suggests setup didn't lead anywhere."],
            ] },
            { category: "Engagement", metrics: [
              ["Sessions finished per week", "The behavior the whole app is for."],
              ["Routines used again", "High reuse would mean a routine has become someone's normal practice."],
            ] },
            { category: "Retention", metrics: [
              ["Return at 7 and 30 days", "Set against roughly 3% at Day 30 for education apps (AppsFlyer, 2021 data)."],
              ["Coming back after a missed session", "A missed day is a likely place to quit, so restarts would say a lot."],
            ] },
            { category: "Product quality signals", metrics: [
              ["Exercises skipped per session", "A high rate suggests routines are too long."],
              ["Edits soon after the first session", "Heavy editing would mean the starter packs fit badly."],
            ] },
          ]} />
        </Fold>
        <Fold title="Potential revenue paths">
          <Rows items={[
            ["Free for one subject", "Two routines free. Adding a second subject is the paid step."],
            ["Sync between devices", "A subscription that makes sense once there's history worth protecting."],
            ["Deeper progress reports", "What gets skipped and how pace changes. Useful after several weeks of sessions."],
          ]} />
        </Fold>
      </Section>

      <Section id="next" label="What's Next" title="Next priorities and what building this taught me.">
        <Priorities items={[
          { title: "Reminders when the app is closed", priority: "High", body: "Today shows what's due once you open the app. A phone notification at a time you choose would reach you on the days you forget." },
          { title: "A better default without a schedule", priority: "High", body: "If you don't plan days, you still have to pick a routine each time. Offering the last one you used would save that step." },
          { title: "Corrections that reach the Hub", priority: "Medium", body: "You can fix a finished session in the app, but the Hub keeps the first version it was sent. An edit should update both." },
        ]} />
        <Lessons items={[
          ["Setup comes after the payoff", "People won't do hard setup for a benefit they haven't seen. Starter packs put the benefit first."],
          ["Saying no got easier", "Once the model was clear, each request for tempo or split times answered itself."],
          ["Using it beat planning it", "My first idea was sessions made for you. Running the app showed me I wanted to choose, and the product got better when I let the idea go."],
        ]} />
      </Section>
    </CaseStudy>
  );
}
