import CaseStudy, {
  Changes, DecisionMap, Decisions, Demo, Fold, Insight, Lessons, Metrics, Model, P, Points, Priorities, Rows, Section, Src, TargetUser,
} from "@/components/case-study/kit";
import HubDataDemo from "@/components/demos/HubDataDemo";
import HubLockDemo from "@/components/demos/HubLockDemo";
import HubSharingDemo from "@/components/demos/HubSharingDemo";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  path: "/projects/privacy",
  image: "privacy",
  title: "Privacy Controls Case Study",
  description: "A PM case study: the privacy and security controls across five connected apps. See what each app shares, stop any of them, and take or delete your data.",
});

// Product facts come from the five apps' repos, mostly the Hub's (supabase/migrations, app/tests, docs/data-map.md).
// What's live and what isn't was checked against the server's own list of migrations on January 1, 2027. Recheck both before changing one.

export default function PrivacyCaseStudy() {
  return (
    <CaseStudy
      slug="privacy"
      what="Five apps share one picture of your day. These controls show what each app sends, let you stop any of them, and let you take your data or delete it."
      hook="Connect the apps you want. Stay in charge of what they share."
      built="Built solo across Hub, Brobot, FreshPrep, MakePerfect and Recipe Swipe. They have one user today, me."
      stats={[
        { value: "73%", label: "of U.S. adults feel little or no control over the data companies collect", source: <Src id="pewPrivacy">Pew, 2023</Src> },
        { value: "67%", label: "understand little or nothing about what companies do with it", source: <Src id="pewPrivacy">Pew, 2023</Src> },
        { value: "56%", label: "often agree to privacy policies without reading them", source: <Src id="pewPrivacy">Pew, 2023</Src> },
      ]}
      statsLine="Agreeing takes one tap. Staying in control should be as easy."
      three={[
        ["Each app gets its own limited sign-in", "It works with that app's own records. Anything it needs from another app comes as one small, agreed answer."],
        ["Stopping is one switch", "You can turn off any app from one page. Its sign-in ends at once, and the app itself keeps working."],
        ["The database enforces it", "The rules sit next to the data. A mistake on a screen can't show one person's rows to another."],
      ]}
      proof="17 automated tests cover what each app's sign-in can and can't do. They run on every push, against a database built from the same files as the real one."
      closing="This work taught me that a privacy promise is a feature with a spec. If I can't say which rule keeps it and which test checks it, I haven't built it yet."
    >
      <Section id="problem" label="The Problem" title="Connecting apps usually means giving them everything.">
        <P>
          Apps are more useful when they work together. Dinner can follow the workout, and a habit can remind you in the app you already have open. But the moment you connect them, it gets hard to tell who can see what, and harder to take it back.
        </P>
        <Points items={[
          { title: "One big yes", body: "Connecting often comes as a single button. You accept all of it or go without." },
          { title: "No list to check", body: "A week later, nobody remembers which apps were connected or what they send." },
          { title: "Leaving is unclear", body: "Does disconnecting stop new data, erase old data, or both? Most people have to guess." },
          { title: "Together, it says more", body: "A meal is a small fact. Meals, workouts and habits side by side describe someone's life." },
        ]} />
      </Section>

      <Section id="market" label="The Opportunity" title="Policies explain. People need something they can press.">
        <TargetUser
          who="People who want their apps connected and want to know what that means."
          body="They'll share when there's a reason to. They also want to see it, change their mind, and leave without losing anything."
          traits={[
            ["Uses several apps", "They already see the value of one shared day."],
            ["Won't read a policy", "The answer has to be on the screen where they decide."],
            ["Might change their mind", "Stopping should be as easy as starting."],
          ]}
        />
        <Fold title="Market detail">
          <P>
            Pew surveyed 5,101 U.S. adults in May 2023. Most felt they had little say over the data companies collect, and 61% thought privacy policies do a poor job of explaining how it&apos;s used (<Src id="pewPrivacy">Pew, 2023</Src>).
          </P>
          <Points columns={3} items={[
            { title: "Reading doesn't scale", body: "A longer policy won't help someone who taps agree to get past it." },
            { title: "Control can be shown", body: "A list and a switch answer “what do you share?” in a few seconds." },
            { title: "Small apps can do this", body: "Five apps by one person can hold less data and explain all of it." },
          ]} />
        </Fold>
      </Section>

      <Section id="insight" label="The Insight">
        <Insight
          quote="Give each app a key to its own room."
          body="One sign-in for everything is easy to build, and it makes every app as powerful as the strongest one. Here the Hub holds the whole day, and each connected app works with its own part. The person holds the switch for every key."
          harder="A limit only counts if it holds when the app asks for more."
          harderBody="Hiding a button isn't protection. So the limit is checked by the database on every request, whatever the app's own code says, and tests ask for things they shouldn't get."
        />
        <Fold title="How that shaped the strategy">
          <Points columns={3} items={[
            { title: "Send less", body: "Apps send short facts from a fixed list. The Hub turns down any type that isn't on it." },
            { title: "Limit each key", body: "Apps, widgets and people each get only the access their job needs." },
            { title: "Make leaving easy", body: "Stop, export and delete are ordinary screens, written in plain words." },
          ]} />
        </Fold>
      </Section>

      <Section id="business-case" label="Business Case" title="The design centers on one metric: people who keep two or more apps connected.">
        <P>
          Connected apps give people more reasons to come back, and the connection depends on trust. Health and fitness apps keep about 7% of people to Day 30 (Adjust, 2023). If someone disconnects because they&apos;re unsure what&apos;s shared, the product loses its main advantage.
        </P>
        <Model
          baseline={{ value: "7%", label: "still active at Day 30", source: "Adjust average for health and fitness apps, 2023" }}
          low={{ value: "+0.5 points", label: "5 more people per 1,000 installs" }}
          high={{ value: "+2 points", label: "20 more people per 1,000 installs" }}
          wrong="people who open the page that shows what's shared disconnect more often, and come back less, than people who never see it."
          note="I kept the range small. Clear controls remove a reason to leave, and they aren't why someone installs a workout app."
        />
        <Fold title="How each decision connects to a metric">
          <DecisionMap rows={[
            ["Plain list of what's shared", "Second app connected", "People can say yes to something specific."],
            ["One switch for each app", "Apps turned back on", "Stopping doesn't have to be the end."],
            ["Limited sign-ins", "Data one app can reach", "A problem in one app stays in that app."],
            ["Export and delete", "First app connected", "It's easier to try something you can leave."],
          ]} />
        </Fold>
      </Section>

      <Section id="demos" label="Interactive Demos" title="Try the controls.">
        <P>These follow the Hub&apos;s own screens and rules, with made-up records. Nothing is sent or saved.</P>
        <Demo
          subtitle="Sharing"
          title="Stop one app, keep the rest"
          problem="You want workouts in your day but not meals. With one connection for everything, you'd have to give up both."
          decision="Each app has its own switch, and a line that says what it sends. Tap an app's name in the Hub and stop it, then use that app again. Nothing new arrives until you start sharing."
        >
          <HubSharingDemo />
        </Demo>
        <Demo
          subtitle="Your data"
          title="Take it with you, or delete it"
          problem="“Delete” can mean a lot of things. People need to know what goes, what stays, and whether it can come back."
          decision="Save every record as a file, or a spreadsheet with a row for each day. Deleting asks you to type the word, then clears the Hub's copy. Each app keeps its own history, and the screen says so."
        >
          <HubDataDemo />
        </Demo>
        <Fold title="One more demo: the lock">
          <Demo
            subtitle="On the phone"
            title="A lock that knows you'll be right back"
            problem="Someone borrows your unlocked phone. Your whole day is one tap away."
            decision="An optional lock uses the phone's own fingerprint, face or PIN. It waits a minute before asking, so a quick look at another app doesn't cost you a fingerprint."
          >
            <HubLockDemo />
          </Demo>
        </Fold>
      </Section>

      <Section id="decisions" label="Key Decisions" title="What I chose and why.">
        <Decisions items={[
          { title: "A limited sign-in for each app", body: "MakePerfect can read its practice sessions and can't read meals or habits. The cost is work on every feature that crosses apps: each one needs its own small, agreed answer from the Hub.", tradeoff: "Safety vs. speed to build" },
          { title: "Rules in the database", body: "Every table checks whose row it is before it answers. Changing a rule takes a migration and a test, which is slower than changing a screen. It also covers screens I haven't built yet.", tradeoff: "Certainty vs. flexibility" },
          { title: "Stopping keeps the past", body: "Turning an app off ends its sign-in and leaves what it already sent. Deleting is a separate choice, so nobody loses a month of history by pressing a switch.", tradeoff: "Clear steps vs. fewer steps" },
          { title: "Chat stays out of the Hub", body: "Brobot sends Claude your chat so he can reply, and a notice says so before the first message. The Hub never gets the messages. It gets results, like “workout done,” and Brobot's 1 to 5 guess at how your day went, and its settings say so. It can't tell you why a day went badly, and I accepted that.", tradeoff: "Privacy vs. richer insight" },
          { title: "A separate key for widgets", body: "A home screen widget has to work without opening the app. Its key can load the day and tick the Hub's own habits. The server keeps only a hash of it, so it can check the key and can't show it again.", tradeoff: "Convenience vs. one less key" },
          { title: "Only my apps, checked twice", body: "The Hub installs the copies packed inside it, and checks each file before installing. It gives a sign-in code only to an app with the right name and signature. Other developers' apps can't join this way.", tradeoff: "Trust vs. openness" },
          { title: "Saved sign-ins stay on the phone", body: "They're encrypted with a key Android holds, and left out of backups. After moving to a new phone, you sign in again.", tradeoff: "Protection vs. easy moves" },
          { title: "Codes instead of passwords", body: "The Hub hands each app a code that works once. The other apps never need to see the password, and no two share a sign-in.", tradeoff: "Less exposure vs. more parts" },
        ]} />
      </Section>

      <Section id="scope" label="Scope & Evolution" title="What's live, what's built, and what's next.">
        <P>The controls that protect data are running today. Some finished work is waiting to be switched on, so it&apos;s listed separately.</P>
        <Fold title="Live on the Hub's server">
          <Rows items={[
            ["Your rows are yours", "Each table answers only for the person signed in. Tests use two accounts and check that neither sees the other's."],
            ["Limits for each app", "An app reads and sends as itself. It can't act as another app or as the Hub."],
            ["Stop and start sharing", "Turning an app off ends its sign-in and blocks a new one until you turn it back on."],
            ["Single-use codes", "One sign-in covers the set. Codes expire, and the server keeps only a hash."],
            ["The widget's own key", "Loads today and ticks habits. Making a new key ends the old one."],
            ["Delete all data", "Removes your records from the Hub, and nobody else's. An app you turned off stays off."],
          ]} />
        </Fold>
        <Fold title="In the apps' current builds">
          <Rows items={[
            ["Encrypted sign-ins", "All five apps, using the phone's own secure storage."],
            ["A notice before the first chat", "Brobot says what goes to Claude. Nothing goes to Claude until you tap “Got it.”"],
            ["Export and erase", "Hub, Brobot, FreshPrep and MakePerfect can save a copy and erase what they hold. In Recipe Swipe you can delete your account."],
            ["A “What's shared” page", "Each app lists what it sends and where, in everyday words. I checked each list against the code, and fixed the lines that had fallen behind."],
            ["The Hub's lock", "Optional. Widgets still show their part of the day, and the setting says so."],
            ["Checks on every push", "Tests, a check for known problems in the packages I ship, and a scan for leaked keys."],
          ]} />
        </Fold>
        <Fold title="Built, not live yet">
          <Rows items={[
            ["Delete your Hub account", "Built and tested. It asks for your password again first, and a connected app can't do it."],
            ["A smaller answer for widgets", "Trims what the widget's key loads to what the widgets show."],
            ["Updated daily limits for Brobot's chat", "A new way of counting requests, run only by the server."],
          ]} />
        </Fold>
        <Fold title="Not built yet">
          <Rows items={[
            ["Export for Recipe Swipe", "The other four have it. This one doesn't yet."],
          ]} />
        </Fold>
        <Changes items={[
          ["Apps went from a shared level of access to their own", "The first connection gave each app the same kind of sign-in the Hub has. That was fine for proving the idea. Later I limited each sign-in to its app, and the apps already connected kept working without an update."],
          ["Signing in moved from passwords to codes", "At first I typed my password into every app. Now the Hub passes each one a code, which is less typing and keeps the password in one place."],
          ["Widgets learned one action", "The widget's key could only read at first. Ticking a habit from the home screen was worth adding, so the key gained that one action and no others."],
        ]} />
      </Section>

      <Section id="metrics" label="Measuring Success" title="What I'd measure and why it matters.">
        <P>I&apos;m the only user, so there are no results to report. With a small group, the first number I&apos;d watch is how many people still have two or more apps connected after a month.</P>
        <P>My hypothesis: people who can see what&apos;s shared, and stop it, will connect more apps and leave them connected.</P>
        <Fold title="All the metrics I'd watch">
          <Metrics groups={[
            { category: "Understanding", metrics: [
              ["Can say what an app shares", "Ask after they've connected one. If they can't answer, the list isn't working."],
              ["Time to find the switch", "Someone who wants to stop shouldn't have to search."],
            ] },
            { category: "Trust", metrics: [
              ["Two or more apps connected at Day 30", "The main number."],
              ["Apps turned off, then on again", "Shows that stopping feels safe to try."],
            ] },
            { category: "Control", metrics: [
              ["Exports and deletes that finish", "Both should work the first time, every time."],
              ["Questions about what's left", "After a delete, nobody should have to ask."],
            ] },
            { category: "Safety checks", metrics: [
              ["Rows one app can read from another", "Should be zero. The tests check it on every push."],
              ["New tables without a rule", "Should also be zero."],
            ] },
          ]} />
        </Fold>
        <Fold title="Potential revenue paths">
          <Rows items={[
            ["No paid privacy", "Seeing, stopping, exporting and deleting stay free. Charging for them would undo the point."],
            ["A reason to choose the set", "Clear control could help sell the apps together, next to single apps that don't explain themselves."],
          ]} />
        </Fold>
      </Section>

      <Section id="next" label="What's Next" title="Next priorities and what building this taught me.">
        <Priorities items={[
          { title: "Switch on what's built", priority: "High", body: "Account deletion, the smaller widget answer and the new chat limits. Each goes live on its own, with a check after." },
          { title: "Ask five people", priority: "High", body: "Show them the sharing page and ask what Brobot sends. Their wrong answers are the next edit." },
          { title: "Keep the lists true", priority: "Medium", body: "A new feature can make an old sentence wrong. I want a test that fails when an app sends something its page doesn't mention." },
        ]} />
        <Lessons items={[
          ["Write down where data goes first", "I made a map of what each app keeps, sends and deletes. The limits for each app came after I could see it all on one page."],
          ["Test the refusals", "It's natural to test that a feature works. For privacy, the useful test asks for something and expects a no."],
          ["Say what a control doesn't do", "The lock doesn't hide widgets, and stopping doesn't erase. Saying so on the screen takes one line."],
        ]} />
      </Section>
    </CaseStudy>
  );
}
