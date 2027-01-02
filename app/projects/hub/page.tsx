import CaseStudy, {
  Changes, DecisionMap, Decisions, Demo, Fold, GapCheck, Insight, Lessons, Metrics, Model, P, Points, Priorities, Rows, Section, Src, TargetUser,
} from "@/components/case-study/kit";
import HubDayDemo from "@/components/demos/HubDayDemo";
import HubOnceDemo from "@/components/demos/HubOnceDemo";
import HubRewardDemo from "@/components/demos/HubRewardDemo";
import HubSharingDemo from "@/components/demos/HubSharingDemo";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  path: "/projects/hub",
  image: "hub",
  title: "Hub Case Study",
  description: "A PM case study: Hub, one screen that gathers the day from four other apps and shows what to do next.",
});

// Product facts come from the Hub's repo (docs/data-map.md, app/src/lib/today.ts, supabase/migrations). Recheck them there before changing one.

export default function HubCaseStudy() {
  return (
    <CaseStudy
      slug="hub"
      what="One screen for the workouts, meals, practice and habits that live in four other apps. It shows what's next, then opens the right app to do it."
      hook="Your whole day, from every app, in one list."
      built="Built solo as a working Android and web app. It connects Brobot, FreshPrep, MakePerfect and Recipe Swipe with one sign-in."
      stats={[
        { value: "71%", label: "of U.S. adults surveyed use health-related apps", source: <Src id="reach3">Reach3 Insights, 2025</Src> },
        { value: "57%", label: "own a wearable or other connected health device", source: <Src id="rockHealth">Rock Health, 2025</Src> },
        { value: "74%", label: "of wearable users surveyed worry about data privacy", source: <Src id="clutch">Clutch, 2026</Src> },
      ]}
      statsLine="Each app gets better at its own part of the day. None of them shows the day."
      three={[
        ["Open the app, don't copy it", "The Hub shows what's next and hands you to the app that does it best. There's one workout player to keep working, and it lives in Brobot."],
        ["Each thing once", "A habit in one app and its reminder in another are a single row, which ticks itself when either app reports it."],
        ["A short list of what's shared", "Each app may send a few kinds of facts. The Hub turns everything else away."],
      ]}
      closing="Hub taught me that connecting products is mostly deciding who owns what. Once each app owned its own record, the day could fit on one screen."
    >
      <Section id="problem" label="The Problem" title="Each app knows one part of the day.">
        <P>
          A workout app knows about workouts. A meal app knows about meals. Both can be excellent, and you still have to open each one to find out what&apos;s left today. The more good apps you use, the more of the planning falls back on you.
        </P>
        <Points items={[
          { title: "Checking is a chore", body: "Finding out what's left means opening three apps and holding the answers in your head." },
          { title: "Nothing decides what's next", body: "Every app says its own thing is due. None of them knows that dinner comes after the workout." },
          { title: "Progress is in pieces", body: "A good week can be five workouts, ten meals and four practice sessions, in three different charts." },
          { title: "The same thing shows up twice", body: "A habit in one app and a reminder in another are one thing to do, with two boxes to tick." },
        ]} />
      </Section>

      <Section id="market" label="The Opportunity" title="Plenty of apps collect the past. Few help with today.">
        <TargetUser
          who="People who already use two or more self-improvement apps and have lost sight of the whole day."
          body="They like the apps they have. They're tired of checking them."
          traits={[
            ["Already committed", "They have the routines. What they need is one place to see them."],
            ["Short on attention", "They check between other things, so the answer has to fit on one screen."],
            ["Careful with data", "They want to know what crosses over, and how to stop it."],
          ]}
        />
        <Fold title="Market detail and how I checked the gap">
          <P>
            In a December 2025 survey of 1,043 U.S. adults, 71% used health-related apps and 64% used health devices (<Src id="reach3">Reach3 Insights</Src>). Sharing makes people careful: 74% of the wearable users Clutch surveyed worry about the privacy of that data (<Src id="clutch">Clutch, 2026</Src>).
          </P>
          <Points columns={3} items={[
            { title: "The data already exists", body: "Each app records what was planned and what got done. Nobody has to enter anything twice." },
            { title: "Looking back is well covered", body: "Trends and correlations have good products. A shared plan for today mostly doesn't." },
            { title: "Trust decides who connects", body: "People will share if they can see what's shared. “Connect everything” asks for too much." },
          ]} />
          <div className="mb-5">
            <Rows items={[
              ["Single-purpose apps", "Great at their own job. They have no idea what else is on your plate."],
              ["Health Connect and Apple Health", "Gather readings such as steps, sleep and workouts. They hold the data and don't plan the day."],
              ["Personal tracking dashboards", <>Look back. Exist finds trends and links between your habits, for <Src id="exist">$6.99 a month</Src>.</>],
              ["To-do lists", "Hold anything you type in. They don't know you already did it in another app."],
            ]} />
          </div>
          <GapCheck
            mine="I use these apps myself. Finding out what was left in a day meant opening three of them, and the best one still couldn't tell me about the other two."
            compared="I read the product pages for Exist, Health Connect, Apple Health and the Google Health app. All of them bring data together. None described one list of what's left today across apps, or rewards that span them."
            finding="combining data is well covered. The opening is turning it into the next thing to do."
          />
        </Fold>
      </Section>

      <Section id="insight" label="The Insight">
        <Insight
          quote="The Hub tracks. The apps act."
          body="It was tempting to rebuild a small workout player and a small meal planner inside the Hub. Each would have been worse than the app beside it. So the Hub answers one question, what's next, and hands you to the app that does that job best."
          harder="Connecting apps makes each one more useful, and a leak more serious."
          harderBody="A list of meals says little by itself. Add workouts, mood and weight, and it describes a person. So each app sends a short, fixed list of facts, and everything else stays where it was written."
        />
        <Fold title="How that shaped the strategy">
          <Points columns={3} items={[
            { title: "One list, in order", body: "Workouts, meals, reminders, habits and practice sit in time order, with the next thing on top." },
            { title: "Short, fixed messages", body: "Apps send what happened: workout done, meal eaten. The Hub turns away anything that isn't on the list." },
            { title: "Every app still works alone", body: "Each keeps its own data and runs offline. Disconnect one and the rest carry on." },
          ]} />
        </Fold>
      </Section>

      <Section id="business-case" label="Business Case" title="The design centers on one metric: people using two or more of the apps each week.">
        <P>
          Health and fitness apps keep about 7% of people to Day 30 (Adjust, 2023), and an app that matters once a day is easy to forget. With a shared Today, opening it for a workout also shows dinner and guitar practice, so each app brings people back to the others.
        </P>
        <Model
          baseline={{ value: "7%", label: "still active at Day 30", source: "Adjust average for health and fitness apps, 2023" }}
          low={{ value: "+1 point", label: "10 more people per 1,000 installs" }}
          high={{ value: "+3 points", label: "30 more people per 1,000 installs" }}
          wrong="people with two apps connected come back no more often than they did with one."
          note="The cost side stays small. Each app sends short text records and there's no AI anywhere in the Hub, so one more day of someone's data costs very little to hold."
        />
        <Fold title="How each decision connects to a metric">
          <DecisionMap rows={[
            ["One list with the next thing on top", "Days opened per week", "A reason to look on days when one app alone has nothing to say."],
            ["Rows that open the right app", "People using two or more apps", "Every app gets visits from the others."],
            ["One sign-in for the whole set", "Second app connected", "The step most likely to lose people takes no typing."],
            ["Rewards across apps", "Weeks with a goal met", "Something to work toward that no single app could offer."],
          ]} />
        </Fold>
      </Section>

      <Section id="demos" label="Interactive Demos" title="See the day come together.">
        <P>Each one follows the real app&apos;s rules, with made-up names and numbers. Nothing you tap leaves this page.</P>
        <Demo
          subtitle="Today"
          title="One day from four places"
          problem="Three apps each say something is due. You still have to work out what comes first, and a habit that is in two apps looks like two jobs."
          decision="One list in time order, with each thing once. Next is whatever's coming up, or the latest thing you missed. Tapping a row opens the app it belongs to. Try another time of day, or disconnect an app."
        >
          <HubDayDemo />
        </Demo>
        <Demo
          subtitle="Privacy"
          title="Choose what crosses over"
          problem="Connecting an app usually means agreeing to share everything in it. People either say yes without looking, or say no."
          decision="Each app has a short list of things it may send, and the Hub accepts nothing else. Chats, notes and shopping lists stay put. Any app can be switched off without breaking it."
        >
          <HubSharingDemo />
        </Demo>
        <Fold title="Two more demos: rewards and counting">
          <Demo
            subtitle="Rewards"
            title="Rewards that span apps"
            problem="“Takeout after five days on track” is a deal people already make with themselves. No app could keep it, because the meals are in one place and the plan is in your head."
            decision="The Hub counts days using what the apps report. A day counts once it's over and mostly logged, so an empty day earns nothing. A miss never takes back what you've earned, and a reward waits until you use it."
          >
            <HubRewardDemo />
          </Demo>
          <Demo
            subtitle="Trust"
            title="Never counted twice"
            problem="Phones lose signal and apps get reinstalled, so the same workout can be sent more than once. One wrong total and people stop believing all of them."
            decision="Every event gets an ID worked out from what happened. Send it again and the ID matches, so the Hub knows it already has that one. Try to break the count."
          >
            <HubOnceDemo />
          </Demo>
        </Fold>
      </Section>

      <Section id="decisions" label="Key Decisions" title="What I chose and why.">
        <Decisions items={[
          { title: "Open the app, don't copy it", body: "A tap leaves the Hub. In return, people get the full workout player or meal planner, and there's only one of each to build and keep working.", tradeoff: "Focus vs. fewer taps" },
          { title: "Each thing once", body: "A Hub habit that also reminds you in Brobot is one row. Finish it in Brobot and the Hub marks it done by itself.", tradeoff: "Clarity vs. simple code" },
          { title: "One missed day is fine", body: "A single miss doesn't end a habit's run. Two scheduled misses in a row do. People who slip once should have a reason to come back tomorrow.", tradeoff: "Kindness vs. strictness" },
          { title: "Apps connect to the Hub, never to each other", body: "Send a recipe from Recipe Swipe and the Hub passes it to FreshPrep. Each app has one connection to look after, however many join.", tradeoff: "One hub vs. direct links" },
          { title: "Sign in once, without sharing the password", body: "The Hub gives each app a single-use code. Passing the password around would have been quicker, and the other apps have no need for it.", tradeoff: "Safety vs. build time" },
          { title: "Mood links wait three weeks", body: "Mood on workout days can be compared with other days, but only after 21 days of data. The screen says it shows a pattern and can't show a cause.", tradeoff: "Trust vs. early answers" },
          { title: "A lock that gives you a minute", body: "You can lock the Hub with a fingerprint or PIN. It waits a minute first, because checking a recipe and coming back shouldn't cost a fingerprint.", tradeoff: "Privacy vs. nuisance" },
          { title: "Weekly review uses each app's own targets", body: "Progress reads the targets already set in the other apps. There's no second place to set a goal, and no two numbers to disagree.", tradeoff: "One source vs. flexibility" },
        ]} />
      </Section>

      <Section id="scope" label="Scope & Evolution" title="What the first version had, what waited, and what changed.">
        <P>It had to be worth opening every day for one person with my four apps. Anything that only matters with more people or more apps had to wait.</P>
        <Fold title="What it does today">
          <Rows items={[
            ["Today", "Everything left from every app in time order, calories left, and what's done."],
            ["Habits and weight", "Habits with the last seven days, and a weight trend that smooths out daily swings."],
            ["Progress and rewards", "A weekly review against each app's targets, and rewards earned across apps."],
            ["Connections", "One sign-in for the set, a list of what each app shares, and a switch to stop it."],
            ["Three home screen widgets", "Today, calories left, and habits with rewards, without opening the app."],
            ["Suite installer", "Install and update the other apps from inside the Hub."],
            ["Your data", "Export everything, or delete what the Hub holds."],
          ]} />
        </Fold>
        <Fold title="What I left out of it">
          <Rows items={[
            ["Apps made by other people", "Health Connect is the natural next source. My own apps came first, because I could change both sides while the format settled."],
            ["An app store release", "I install it by hand on my phone. A store release needs account deletion switched on first. That's built, tested and waiting."],
            ["An AI summary of the week", "The weekly review already says what happened in plain numbers. A summary would add cost and a chance of being wrong."],
            ["Marking other apps' tasks done in the Hub", "It's quicker, and it means two apps can disagree about what happened. The app that owns the task keeps the record."],
          ]} />
        </Fold>
        <Changes items={[
          ["Today was rebuilt around what's next", "The first Today was a dashboard: a card for weight, a card for habits, a card for each app. It reported the day without helping with it. Now it's a list in time order with the next thing on top, and the connected apps have a page of their own."],
          ["Signing in and syncing became automatic", "The first version asked me to sign in to each app and then press Sync. A day on my own phone was enough to see that I wouldn't keep doing that. Now one sign-in covers the set, and apps send on their own."],
          ["The five apps became a family", "Each app was designed alone, and side by side they looked unrelated. They now share shapes, type and motion, and each keeps its own color and character."],
          ["Explanations became tips", "Helper text sat on every page forever. Most of it now shows on a first visit and then leaves."],
        ]} />
      </Section>

      <Section id="metrics" label="Measuring Success" title="What I'd measure and why it matters.">
        <P>I&apos;m the only user so far, so there are no results to report. The first number I&apos;d watch with a small group is how many people use two or more of the apps in a week.</P>
        <P>My hypothesis: people who see the whole day in one place will come back more often, and will keep using more than one of the apps.</P>
        <Fold title="All the metrics I'd watch">
          <Metrics groups={[
            { category: "Activation", metrics: [
              ["Second app connected on day one", "With one app the Hub repeats what you know. The value starts at two."],
              ["First row opened", "Shows that people use the list to act and don't just look at it."],
            ] },
            { category: "Engagement", metrics: [
              ["People using two or more apps a week", "The main number. It's what a shared day should change."],
              ["Days opened per week", "A plan for today is only useful if it's checked most days."],
            ] },
            { category: "Retention", metrics: [
              ["Active after 30 days", "Health and fitness apps average about 7% (Adjust, 2023)."],
              ["Habits resumed after a miss", "Tests whether forgiving one missed day brings people back."],
            ] },
            { category: "Trust signals", metrics: [
              ["Apps switched off", "If people stop one app sharing, its list asks for too much or explains too little."],
              ["Totals that disagree", "The Hub and the app should always match. This should be zero."],
            ] },
          ]} />
        </Fold>
        <Fold title="Potential revenue paths">
          <Rows items={[
            ["Free with the apps", "The Hub makes every app in the set more useful, so it works best as the reason to install a second one."],
            ["One subscription for the set", <>One price for all the apps. Exist charges <Src id="exist">$6.99 a month</Src> for tracking alone, which gives a rough guide.</>],
            ["Connections for other developers", "The event format is documented and tested, so another app could join without changes to the Hub."],
          ]} />
        </Fold>
      </Section>

      <Section id="next" label="What's Next" title="Next priorities and what building this taught me.">
        <Priorities items={[
          { title: "A month of real use", priority: "High", body: "My own data first, then a few people who use at least two of the apps. Does the list change what they do?" },
          { title: "Health Connect", priority: "High", body: "Steps, sleep and workouts from apps I didn't build. It opens the Hub to people who only use one of mine." },
          { title: "Plan tomorrow tonight", priority: "Medium", body: "Show tomorrow's list in the evening, so a clash between a late workout and a long recipe shows up in time." },
        ]} />
        <Lessons items={[
          ["A hub earns its place by leaving things out", "Every connected app is a reason to add a feature. Sending people to the app that does it best kept the Hub small enough to read at a glance."],
          ["Integration is mostly agreement", "Moving the data was the easy part. Deciding what “done” means, whose record wins and when a day ends took most of the thinking."],
          ["Privacy is easier to design than to add", "Writing down what each app sends, before building the connection, settled arguments the code would have started later."],
        ]} />
      </Section>
    </CaseStudy>
  );
}
