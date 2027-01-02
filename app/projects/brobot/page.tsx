import CaseStudy, {
  Changes, DecisionMap, Decisions, Demo, Fold, GapCheck, Insight, Lessons, Metrics, Model, P, Points, Priorities, Rows, Section, Src, TargetUser,
} from "@/components/case-study/kit";
import BrobotBargainDemo from "@/components/demos/BrobotBargainDemo";
import BrobotCardDemo from "@/components/demos/BrobotCardDemo";
import BrobotRotationDemo from "@/components/demos/BrobotRotationDemo";
import BrobotComebackDemo from "@/components/demos/BrobotComebackDemo";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  path: "/projects/brobot",
  image: "brobot",
  title: "Brobot Case Study",
  description: "A PM case study: Brobot, a friendly robot who texts you at gym time and bargains hard to help you do your best.",
});

// Product facts come from the Brobot repo. Recheck them there before changing one.

export default function BrobotCaseStudy() {
  return (
    <CaseStudy
      slug="brobot"
      what="The friend who's always in your corner and always happy to help. Brobot texts you at gym time, cheers for your best, and bargains hard to help you get there."
      hook="He's tough to talk down because he believes in you. Showing up today helps you tomorrow."
      built="Built solo. Working Android app, with replies written by Claude."
      stats={[
        { value: "22.5%", label: "of U.S. adults 25+ meet both exercise guidelines", source: <Src id="cdc">CDC, 2022</Src> },
        { value: "7%", label: "Day-30 retention in health apps", source: "Adjust, 2023" },
        { value: "27%", label: "more gym visits from the best of 54 programs in one study", source: <Src id="milkmanSummary">Milkman et al., 2021</Src> },
      ]}
      statsLine="That program rewarded people for coming back after a missed workout."
      three={[
        ["He goes first", "The app opens with a text from Brobot at your check-in time. All you have to do is reply, and even an excuse is a reply."],
        ["He bargains for your best", "Every day opens at the full 30 minutes. He makes your case before each step down, and he's thrilled with whatever you land on."],
        ["The app decides, the AI talks", "Claude writes the words. Fixed rules set the limits, so a clever argument can't win more than one step."],
      ]}
      closing="Brobot taught me that tone is a product decision. The same reminder can nag or cheer, and only one of them gets an answer."
    >
      <Section id="problem" label="The Problem" title="Workouts get skipped in the five minutes before they start.">
        <P>
          The plan usually exists. So does the gym membership. What goes missing is the push at 4:45 on a long day, when the couch is right there and nobody will know. By the time you open a fitness app, the hard part is already over.
        </P>
        <Points items={[
          { title: "All or nothing", body: "A full session feels like too much, so the day becomes a zero. Nobody offers the version you'd actually say yes to." },
          { title: "Reminders that don't answer back", body: "A notification says “time to work out.” You swipe it away. It has no reply to “I'm tired.”" },
          { title: "One miss turns into five", body: "A broken streak makes the next workout feel pointless. The app that was meant to help is now proof that you quit." },
          { title: "No one to answer to", body: "A friend waiting at the gym gets you out the door. Most people don't have one every day at the right time." },
        ]} />
      </Section>

      <Section id="market" label="The Opportunity" title="Plenty of apps coach the workout. Few coach the decision to do it.">
        <TargetUser
          who="People who know what to do, want to have done it, and keep skipping it."
          body="They have a routine and a full-time job, and their workouts lose to the end of the day."
          traits={[
            ["Already bought in", "They're glad after a workout. It's the skipped ones they regret."],
            ["Predictable moment", "The skip tends to happen around the same hour, so that's when to show up."],
            ["Already texting", "A chat asks nothing new of them. There's no dashboard to learn."],
          ]}
        />
        <Fold title="Market detail and how I checked the gap">
          <P>
            In 2022, 22.5% of U.S. adults 25 and over met the federal guidelines for both cardio and strength (<Src id="cdc">CDC</Src>). A study of 61,293 gym members tested 54 programs for getting people to go more often. The best one gave a small reward for coming back after a missed workout, and raised weekly visits by 27%. Only 8% of the programs still had a measurable effect after they ended, which is a good argument for a buddy who sticks around (<Src id="milkman">Milkman et al., 2021, Nature</Src>).
          </P>
          <Points columns={3} items={[
            { title: "AI coaches wait to be opened", body: "They'll adjust a plan well once you ask. Someone about to skip isn't asking." },
            { title: "Streaks punish the wrong person", body: "They suit people who are already consistent, and give everyone else a reason to stop looking." },
            { title: "Accountability is priced as a luxury", body: "A person who checks on you daily is a premium service. The checking in is the part that software can do." },
          ]} />
          <div className="mb-5">
            <Rows items={[
              ["Workout planners and trackers", "Help once you've started. They have little to offer someone deciding whether to start."],
              ["Habit trackers", "Record that you skipped. A streak counter can't talk you out of it."],
              ["Calendar alerts and reminders", "Say the same thing every day, and take a swipe for an answer."],
              ["A human coach who texts you", <>Works the way people need it to, at around $150 a month when Future launched (<Src id="future">TechCrunch, 2019</Src>).</>],
            ]} />
          </div>
          <GapCheck
            mine="I had the routines and the equipment. The workouts I missed were the ones after a long day, when I didn't feel like it and nothing pushed back. I built Brobot for that moment, and I'm his first user."
            compared="I compared how the main options are described: AI coaches such as Fitbod and Fitbit, a human coach by text (Future), habit trackers, and plain reminders. The one that reaches out and argues with your excuse is the one with a person behind it."
            finding="affordable apps help with the workout. Getting someone to start it is mostly left to willpower."
          />
        </Fold>
      </Section>

      <Section id="insight" label="The Insight">
        <Insight
          quote="You usually have more in you than you think at 4:45."
          body="A tired person makes a low first offer. A good friend knows you can do more, and says so. So Brobot speaks up for the version of you who wanted this: he starts with the full workout, gives ground slowly, and helps you do the most you can today. If that's ten minutes, he's thrilled with ten."
          harder="Getting someone to work out today is a good text message. Getting them back after a bad week is a product."
          harderBody="A friendly voice wears off, and every nudge is easier to ignore than the last. So the design has to work on someone who has stopped answering: kinder words after missed days, a total that never goes down, and a reason to open the message that has nothing to do with guilt."
        />
        <Fold title="How that shaped the strategy">
          <Points columns={3} items={[
            { title: "He goes first", body: "The app opens with a text from Brobot at your check-in time. You only have to reply, and even an excuse is a reply." },
            { title: "He goes to bat for your best", body: "Every day opens at the full 30, even after a bad week. When you waver, he reminds you what you can do before he offers a step down." },
            { title: "Every nudge points at one thing", body: "Reminders, cards and the widget all lead to the workout or task that's due. Nothing asks for attention just to get it." },
          ]} />
        </Fold>
      </Section>

      <Section id="business-case" label="Business Case" title="The design centers on one metric: coming back after a miss.">
        <P>
          Health and fitness apps keep about 7% of people to Day 30 (Adjust, 2023). Almost everyone misses a workout in their first month, and I think that first miss is where many leave.
        </P>
        <P>
          So the number to design for is the comeback rate: of the people who miss a check-in, how many finish a workout within seven days? Brobot saves his kindest words and best surprises for that week, and still asks for the full workout, because he thinks you can do it.
        </P>
        <Model
          baseline={{ value: "7%", label: "still active at Day 30", source: "Adjust average for health and fitness apps, 2023" }}
          low={{ value: "+1 point", label: "10 more people per 1,000 signups" }}
          high={{ value: "+5 points", label: "50 more people per 1,000 signups" }}
          wrong="people who get his welcome back after a miss return no sooner than people who get a plain reminder."
          note="Retention also has to outrun cost here. Every chat reply is a paid AI call, so an engaged user costs more than one who only taps buttons. Check-ins, reminders, fact cards and achievements are written ahead of time and cost nothing to show."
        />
        <Fold title="How each decision connects to a metric">
          <DecisionMap rows={[
            ["Bargaining hard, then settling", "Minutes agreed per check-in", "Gets the most out of a hard day, and keeps the day when the full workout is off the table."],
            ["Totals that never reset", "Comeback rate", "Someone returning after a bad week still has something to add to."],
            ["One secret trading card a day", "Tasks finished per day", "Any task could be the one that opens it, so there's a reason to do the next one."],
            ["Workouts built in chat", "Time to first workout", "Describe what you want and get a routine, with no setup screen in between."],
          ]} />
        </Fold>
      </Section>

      <Section id="demos" label="Interactive Demos" title="Try to talk him down.">
        <P>Each one is the real app&apos;s screen and rules, on sample data. The replies here are scripted, so nothing you tap or type goes to an AI. In the app, Claude writes them.</P>
        <Demo
          subtitle="Conversation"
          title="Talk your way out of it. Try."
          problem="When someone says they're too tired, most apps have two answers: do the whole workout or skip it. So people skip it."
          decision="He opens at 30 and makes the case for you before every step down: 20, then 15, then 10. Whatever you land on, he's glad to help, builds the workout to fit, and cheers you on to a little more. If you're sick, he tells you to rest."
        >
          <BrobotBargainDemo />
        </Demo>
        <Demo
          subtitle="Coming back"
          title="Welcome back, no lecture"
          problem="After a few missed days, a streak of zero and a wall of reminders make quitting feel finished."
          decision="Two misses in a row change his tone, and four change it again. He says the number once, kindly. When you answer, he stops counting and gets on with it. The total of finished workouts never goes down."
        >
          <BrobotComebackDemo />
        </Demo>
        <Fold title="Two more demos: the daily card and the rotation">
          <Demo
            subtitle="Motivation"
            title="One card a day. Any task could open it."
            problem="Reminders get ignored because they all say the same thing. Handing out something new with each one would only teach people to wait for the next."
            decision="Each day has one trading card: a strange, true fact with its own picture of Brobot. One thing on your list opens it, and which one is a secret. Finish everything and it always opens. Miss it and the same card comes back tomorrow."
          >
            <BrobotCardDemo />
          </Demo>
          <Demo
            subtitle="Planning"
            title="A rotation that waits for you"
            problem="Plans tied to weekdays punish a missed day. Skip Monday and push day is gone until next week, or the whole week has to be moved around."
            decision="The order only moves when you finish something. A workout can take one turn, come up between all the others, tack onto the end, or sit out as a backup for the worst days. Brobot can build any of these from a chat message."
          >
            <BrobotRotationDemo />
          </Demo>
        </Fold>
      </Section>

      <Section id="decisions" label="Key Decisions" title="What I chose and why.">
        <Decisions items={[
          { title: "He doesn't give up on you easily", body: "He makes a real case for you before each step down, and ten minutes is his lowest offer. Giving in faster would get more yeses and less effort. If five is truly all you have, just say so and he's all in on five.", tradeoff: "Effort vs. an easy yes" },
          { title: "The app decides, the AI talks", body: "The app limits him to one step down per excuse, whatever Claude writes. So a clever argument can't talk him from 30 minutes to 10 in one go. Streaks, cards and what's up next are fixed the same way.", tradeoff: "Reliability vs. spontaneity" },
          { title: "Tough on the excuse, kind to the person", body: "He takes on “I'm tired,” never you, and he's happy to help whatever you bring him. No guilt, no sarcasm, no lectures. A real reason, like being sick, ends the bargaining and keeps the streak.", tradeoff: "Warmth vs. pressure" },
          { title: "One personality", body: "He's a wholesome gym bro who hypes everything and never insults you. A settings page full of coaching styles would make him feel like software.", tradeoff: "Character vs. customization" },
          { title: "He says what he shares, first", body: "Your chats go to Anthropic, the company behind Claude. A notice says so before the first message, and nothing is sent until you've seen it.", tradeoff: "Trust vs. a faster start" },
          { title: "Cards are written ahead of time", body: "All 370 trading cards ship with the app, each with its source and its own picture. Opening one is instant, works offline and costs nothing. New ones arrive with updates.", tradeoff: "Cost vs. endless novelty" },
          { title: "Surprise achievements, no checklist", body: "They show up as a surprise, under names like “Baron von Grunt.” The app never lists the locked ones or your progress toward them, so nobody works out for the checklist.", tradeoff: "Delight vs. goal-setting" },
          { title: "Reminders for the rest of life, too", body: "The same nudges work for supplements, bedtime or the dishes. That stays in because it's the same job: getting one thing done. Meals and skill practice belong to my other apps.", tradeoff: "Usefulness vs. focus" },
        ]} />
      </Section>

      <Section id="scope" label="Scope & Evolution" title="What the first version had, what waited, and what changed.">
        <P>It had to prove one loop: he texts, you answer, you work out, you come back. Anything outside it waited.</P>
        <Fold title="What it does today">
          <Rows items={[
            ["Check-ins that start the conversation", "A time for each day of the week, up to two follow-ups and a last call. They're set ahead on the phone, so they arrive with the app closed."],
            ["Bargaining and trimmed workouts", "He opens at 30 and gives up a step at a time. The exercises are cut to match."],
            ["Workout builder, by hand or in chat", "Home and gym versions, repeat turns, add-ons and backups. Ask Brobot for a routine and he writes one you can save or change."],
            ["Reminders for anything", "Set from a screen or by asking him, and checked off in the app or on the widget."],
            ["Trading cards and achievements", "370 true facts in four rarities, one a day, plus achievements with very silly names."],
            ["Home screen widget", "Today's workout and reminders, without opening the app."],
            ["Optional link to my Hub app", "Shows finished workouts and reminders beside my other apps, if you connect it."],
          ]} />
        </Fold>
        <Fold title="What I left out of it">
          <Rows items={[
            ["A store release", "It installs on Android today, but it isn't in the Play Store. It needs more people using it first."],
            ["Calories and meals", "Already covered by FreshPrep. Adding them here would blur what Brobot is for."],
            ["Photo proof of workouts", "Turns a buddy into an inspector. Taking your word for it fits him better."],
            ["Friends and groups", "A second audience and a second product. One person's habit comes first."],
            ["An iPhone version", "The Android app has to prove the idea before I double the work."],
          ]} />
        </Fold>
        <Changes items={[
          ["He learned who to bargain with", "At first he argued with everyone, even someone who came with a plan: “I have 15 minutes, let's go.” That person had already decided to show up. Now he takes the 15 and cheers them on to finish the rest, and saves the hard bargaining for excuses."],
          ["The routine list became a flexible rotation", "Workouts began as a simple list that took turns. Using it showed me that cardio belongs between lifting days, some workouts are extras, and a bad day needs a backup that never joins the order."],
          ["The reward became a daily surprise", "At first, each card named the one task that opened it. Once you'd done that task, the rest of the list had nothing riding on it. Now the task is a secret, so every one is worth finishing."],
          ["Brobot got a body to match his personality", "He began as a friendly face on a small grey body. Now he's built like a gym machine, and the screen on his chest shows what he's up to: a racing heartbeat when he lifts, a low battery when he's tired."],
          ["Chat changes now come with a receipt", "Brobot can set reminders from a message, and once he said one was set when it wasn't. The app now adds its own card showing exactly what was saved, or that nothing was."],
          ["Anyone can use it without an API key", "The first version asked you to paste in your own key for the AI, which only worked for me. That moved to a server with daily limits, so a new user can just open the app and talk."],
        ]} />
      </Section>

      <Section id="metrics" label="Measuring Success" title="What I'd measure and why it matters.">
        <P>I&apos;m the main user so far, so there are no results to report yet. The first number I&apos;d watch is how many people finish a workout within a week of missing one.</P>
        <P>My hypothesis: people with someone arguing for their best effort will do more on hard days, skip fewer of them, and come back sooner after the ones they miss.</P>
        <Fold title="All the metrics I'd watch">
          <Metrics groups={[
            { category: "Activation", metrics: [
              ["First reply to a check-in", "The product starts when someone answers. If the first text gets no reply, nothing after it matters."],
              ["First workout within three days", "A finished workout is the first proof that he's worth listening to."],
            ] },
            { category: "Engagement", metrics: [
              ["Check-ins that end in a workout", "The core behavior. Splitting it by length shows how much he wins on a hard day, and how often ten minutes saves one."],
              ["Nudges needed per workout", "Should fall over time. If it climbs, the reminders are turning into noise."],
            ] },
            { category: "Retention", metrics: [
              ["Comeback rate after a missed check-in", "The main number: how many people finish a workout within seven days of a miss. It's the moment the product is built for."],
              ["7-day and 30-day return rate", "The comparison with everyone else. Health and fitness apps average about 7% at Day 30 (Adjust, 2023)."],
            ] },
            { category: "Product quality signals", metrics: [
              ["Share of workouts at ten minutes or less", "Some is the point. If it's nearly all of them, he's giving in too easily or the full workouts are too long."],
              ["Notifications turned off", "The clearest sign that the buddy has become a pest."],
            ] },
          ]} />
        </Fold>
        <Fold title="Potential revenue paths">
          <Rows items={[
            ["Free tier", "Check-ins, routines, reminders and cards, with a daily limit on chat. Everything except chat costs almost nothing to run."],
            ["Subscription", "More conversation and more custom workouts. The price follows the cost, since chat is the part that's paid for by use."],
            ["Card and voice packs", "New fact cards and new personalities, for people who already like having him around."],
          ]} />
        </Fold>
      </Section>

      <Section id="next" label="What's Next" title="Next priorities and what building this taught me.">
        <Priorities items={[
          { title: "Put him on other phones", priority: "High", body: "A handful of people who skip workouts, for a month. The comeback rate can't be learned from one user who also built the app." },
          { title: "Receipts for every change", priority: "High", body: "Reminders set in chat show what was saved. Changes to check-in times should work the same way." },
          { title: "Better timing", priority: "Medium", body: "He already notices which days you tend to skip. Next, he should suggest a better time for them instead of trying harder at the same one." },
        ]} />
        <Lessons items={[
          ["Personality is product design", "How he talks decides whether people answer him. Rules like “always open with the full workout” and “never guilt” did more for the product than any screen."],
          ["A reward can train the wrong habit", "A new fact in every reminder would have paid people to ignore him. One card a day, however many nudges go out, and only finishing something opens it."],
          ["Use AI where the answer changes, and rules where it can't", "An excuse needs a fresh reply. A streak needs to be right. Keeping those apart made him funnier, cheaper and easier to trust."],
        ]} />
      </Section>
    </CaseStudy>
  );
}
