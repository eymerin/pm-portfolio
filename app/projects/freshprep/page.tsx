import CaseStudy, {
  Changes, DecisionMap, Decisions, Demo, Fold, GapCheck, Insight, Lessons, Metrics, Model, P, Points, Priorities, Rows, Section, Src, TargetUser,
} from "@/components/case-study/kit";
import RecipeVariantDemo from "@/components/demos/RecipeVariantDemo";
import FreshnessInventoryDemo from "@/components/demos/FreshnessInventoryDemo";
import ScheduleSwapDemo from "@/components/demos/ScheduleSwapDemo";
import RetentionLoopDemo from "@/components/demos/RetentionLoopDemo";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  path: "/projects/freshprep",
  image: "freshprep",
  title: "FreshPrep Case Study",
  description: "A PM case study: FreshPrep, an Android app for the week after meal prep. It tracks what you cooked, what's still fresh, and what to eat when.",
});

// Product facts come from the FreshPrep repo (src/components, src/store). Recheck them there before changing one.

export default function FreshPrepCaseStudy() {
  return (
    <CaseStudy
      slug="freshprep"
      audit
      what="A meal prep system for the part most tools overlook: the week after cooking. It keeps track of what you made, what's still fresh, and what to eat when."
      hook="Most health app users are gone by Day 30. FreshPrep is designed around what brings them back."
      built="Built solo. A working Android app, installed straight to the phone."
      stats={[
        { value: "44%", label: "of Americans surveyed meal prep regularly", source: <Src id="myprotein">MyProtein, 2022</Src> },
        { value: "7%", label: "Day-30 retention in health apps", source: "Adjust, 2023" },
        { value: "$1.7B", label: "health and fitness app revenue in 2022", source: <Src id="adquantum">AdQuantum, 2023</Src> },
      ]}
      statsLine="Plenty of people prep. Few apps keep them."
      three={[
        ["Track the batch", "A cooked batch has servings, a storage type and days left. Every screen creates one or uses one."],
        ["Shop before you prep", "Meals move to the prep list only when shopping is finished, so the app never claims food you don't have."],
        ["Say how far the food goes", "After cooking, it says “Covered through Thursday.” That answers the question a count of meals leaves open."],
      ]}
      proof={<>Then I measured it. Across 24 scripted runs, the weekly loop was already close to its shortest path, and creating a recipe went from 26 taps to 19. <a href="#audit" className="text-site-accent underline underline-offset-2">See the UX audit</a>.</>}
      closing="FreshPrep taught me to look past the moment a product is set up. The cooking was never the hard part. Wednesday was."
    >
      <Section id="problem" label="The Problem" title="Meal prep breaks down after the cooking is done.">
        <P>
          Cooking on Sunday is the part people plan for. Then the week starts, and someone has to remember what was made, whether it&apos;s still safe, and what happens when Tuesday&apos;s plan falls apart.
        </P>
        <Points items={[
          { title: "The plan fades", body: "Sunday's chicken bowls are a good idea. By Wednesday, nobody remembers how many are left." },
          { title: "Shopping from memory", body: "Without scaled amounts or a sorted list, things get bought twice or forgotten." },
          { title: "Nothing gets written down", body: "With no record of when a meal was made, day four is a guess about the chicken." },
          { title: "Same meal again", body: "When you can't see what's there, you eat whatever is in front and the rest goes to waste." },
        ]} />
      </Section>

      <Section id="market" label="The Opportunity" title="Apps cover what to cook and what you ate. The days between are open.">
        <TargetUser
          who="People who already meal prep and lose track during the week."
          body="They set aside a few hours to cook ahead and mean to eat what they made. What they're missing is a way to see it and use it in time."
          traits={[
            ["Already committed", "They prep most weeks without being told to."],
            ["Stuck on the follow-through", "They lose track of food, freshness and days."],
            ["Back every week", "Each new week starts the same job over."],
          ]}
        />
        <Fold title="Market detail and how I checked the gap">
          <Points columns={3} items={[
            { title: "Calorie trackers log what you ate", body: "They have no idea there are four servings of chili in the fridge." },
            { title: "Recipe apps stop at the shopping list", body: "Once you've cooked, they have nothing left to offer." },
            { title: "Notion and spreadsheets can do it", body: "You design the system yourself, and then you have to keep it up to date by hand." },
          ]} />
          <GapCheck
            mine="This was my own problem first: prep on Sunday, confusion by Wednesday, every week."
            compared="I reviewed MyFitnessPal, Cronometer and Lose It for calorie tracking, Mealime, Paprika, Plan to Eat and Whisk for recipes and planning, and Notion and spreadsheets for doing it yourself. Each one stopped at planning or at logging."
            finding="none of the apps I reviewed tracked what was made, how fresh it was, and how to spread it across the week."
          />
        </Fold>
      </Section>

      <Section id="insight" label="The Insight">
        <Insight
          quote="The unit of value isn't the recipe. It's the prepped batch."
          body="A batch gets planned, shopped for, cooked, scheduled and eaten. It has a number of servings, a place it's stored and a day it goes off. Once that was the center of the app, it was clear what each screen was for."
          harder="The first week is easy. The second week is the design problem."
          harderBody="Someone who preps once and leaves got very little. So the app has to be worth opening again: a next step on the schedule, progress toward a weekly target, and a prompt to plan when a new week starts."
        />
        <Fold title="How that shaped the strategy">
          <Points columns={3} items={[
            { title: "A fixed order, free choices", body: "Plan, shop, prep, schedule, eat. The order stays put, and each step leaves room to change your mind." },
            { title: "Food has a state", body: "Servings left, days it's scheduled for, days until it goes off. Every screen shows what's true right now." },
            { title: "Built for the next week", body: "Setup asks how often you prep and how many meals you want. Progress, coverage and the weekly prompt all use those answers." },
          ]} />
        </Fold>
      </Section>

      <Section id="business-case" label="Business Case" title="The design centers on one metric: weekly return.">
        <P>
          A subscription or freemium app earns from people who stay. Health and fitness apps keep about 7% of people to Day 30 (Adjust, 2023), so most leave before a second month of cooking. FreshPrep aims at that stretch.
        </P>
        <Model
          baseline={{ value: "7%", label: "still active at Day 30", source: "Adjust average for health and fitness apps, 2023" }}
          low={{ value: "+1 point", label: "10 more people per 1,000 signups" }}
          high={{ value: "+3 points", label: "30 more people per 1,000 signups" }}
          wrong="people who finish two weekly prep cycles leave by Day 30 at the same rate as people who finish one."
          note={<>Early return is worth watching: 69% of products that led on day-seven return also led at three months (<Src id="amplitude">Amplitude, 2025</Src>). That&apos;s a link between the two. It doesn&apos;t say how much FreshPrep could move either one.</>}
        />
        <Fold title="How each decision connects to a metric">
          <DecisionMap rows={[
            ["“Covered through Thursday”", "Return in week 2", "People leave a prep session knowing what it bought them."],
            ["Prompt for a new week", "Week-over-week return", "It shows up when the habit is most likely to slip."],
            ["Freshness tracking", "Share of meals that expire", "Food that gets eaten is the reason to keep prepping."],
            ["Streak and weekly target", "Active weeks in a row", "Using the app as intended is what moves them."],
          ]} />
        </Fold>
      </Section>

      <Section id="demos" label="Interactive Demos" title="Try the weekly loop.">
        <P>These are the app&apos;s own phone screens and rules, on sample data. They run on this page only.</P>
        <Demo
          subtitle="Inventory"
          title="Know exactly what's ready"
          problem="Without a list of what's in the fridge, people forget what they made, miss the day it goes off, and eat the same thing again."
          decision="Each batch shows its servings, where it's stored and how fresh it is. Freshness is worked out from the prep date, so there's nothing to keep up to date."
        >
          <FreshnessInventoryDemo />
        </Demo>
        <Demo
          subtitle="Weekly return"
          title="One useful next step"
          problem="A meal prep app has to be worth opening after the first session, and again when the next week starts."
          decision="The schedule leads with one thing to do next, then the week's progress. After prep, it says how far the food will carry you."
        >
          <RetentionLoopDemo />
        </Demo>
        <Fold title="Two more demos: planning and scheduling">
          <Demo
            subtitle="Planning"
            title="Plan loosely, decide when you cook"
            problem="On planning day, people often don't know which version they'll make. Forcing a choice gives them a wrong record later."
            decision="Pick several options when you plan, and choose one when you cook. The plan stays loose and the record stays right."
          >
            <RecipeVariantDemo />
          </Demo>
          <Demo
            subtitle="Scheduling"
            title="Schedule food you actually have"
            problem="A meal calendar full of ideas is easy to ignore. By Tuesday, people eat whatever is easiest to see."
            decision="Only cooked food can go on a day. Anything planned can be swapped, and once it's marked eaten it stays put."
          >
            <ScheduleSwapDemo />
          </Demo>
        </Fold>
      </Section>

      <Section id="decisions" label="Key Decisions" title="What I chose and why.">
        <Decisions items={[
          { title: "Shopping before prep", body: "At first, a plan turned into a prep list by itself. Now meals move over when you finish shopping, so food you never bought doesn't turn up as ready to cook.", tradeoff: "Speed vs. accuracy" },
          { title: "No account needed", body: "Your food, plans and recipes live on the phone, so you can start right after installing. Connecting to the Hub, my app that gathers the day from several apps, is optional and came later.", tradeoff: "Easy start vs. sync" },
          { title: "No auto-filled calendar", body: "People decide what to eat on which day after they've cooked. A schedule that guesses wrong a few times stops being trusted at all.", tradeoff: "Automation vs. control" },
          { title: "Coverage before counts", body: "“Covered through Thursday” is worked out from what's ready and how often you eat prepped meals. The exact count is one tap away on Ready.", tradeoff: "Clarity vs. precision" },
          { title: "Freshness looks after itself", body: "Four days in the fridge, 90 in the freezer, counted from the prep date. Expired meals aren't offered when you fill a day.", tradeoff: "Visibility vs. clutter" },
          { title: "Two recipe types", body: "A protein plate is a protein, a carb and a vegetable in any mix. That doesn't fit a base recipe with flavors, so it got a type of its own.", tradeoff: "Simplicity vs. accuracy" },
          { title: "Setup answers get used everywhere", body: "Three questions: how many meals, which ones, how often. The weekly target, the coverage line and the planning stats all come from them.", tradeoff: "Upfront cost vs. later value" },
          { title: "Progress stays out of the tabs", body: "Charts sit in Profile, one tap from the header. The five tabs are for doing things.", tradeoff: "Discovery vs. focus" },
        ]} />
      </Section>

      <Section id="scope" label="Scope & Evolution" title="What the first version had, what waited, and what changed.">
        <P>Version one covered a single loop: plan, shop, prep, schedule, eat. Anything that didn&apos;t make that loop work had to wait.</P>
        <Fold title="What was in the first version">
          <Rows items={[
            ["Batch inventory with freshness", "Servings, storage and days left, updated as you eat."],
            ["A flexible plan", "Choose several options for a meal, and settle on one when you cook."],
            ["Daily and weekly calendar", "Fill days from cooked food, swap meals, mark them eaten."],
            ["Today, This Week, Momentum", "What's next, progress toward your target, and your streak."],
            ["Short setup", "Meals per week, which meals, and how often you prep."],
            ["Everything on the phone", "No account, and it works offline."],
          ]} />
        </Fold>
        <Fold title="What I left out of it, and what came later">
          <Rows items={[
            ["Nutrition", "Calorie apps already do it, and it wasn't why prep fails. Added later as calories and macros per serving with a daily total."],
            ["Expiry notifications", "Added later: at most one a day for food about to go off. It's off until you turn it on."],
            ["Connections and widgets", "An optional link to the Hub and home screen widgets came after the loop worked."],
            ["Sharing with a household", "Still waiting. One person's week has to work first."],
            ["Grocery delivery", "Still waiting. The shopping list does the job without depending on a store."],
            ["Repeating weekly plans", "Still waiting. They need a settled set of recipes."],
          ]} />
        </Fold>
        <Changes items={[
          ["The plan became a list of what to cook", "I first designed it as a weekly schedule. “What will I cook?” and “What's Tuesday's lunch?” turned out to be different questions on different days. Plan answers the first and the calendar answers the second."],
          ["Mix-and-match meals got their own recipe type", "I tried to fit protein plates into a base recipe with flavors. It made planning and shopping wrong, so I added a type made of parts."],
          ["Shopping became a real step", "Turning a plan straight into a prep list felt fast, and it filled the app with food nobody had bought yet."],
          ["The home screen grew from a row of numbers", "Checking in midweek, planning a week and seeing your streak are different jobs. Each got its own part of the screen."],
        ]} />
      </Section>

      <Section id="audit" label="UX Audit" title="Measure where the effort goes, then fix only that.">
        <P>
          After the build, I ran the app through scripted journeys: 12 core tasks on a phone and a desktop screen, 24 runs in all, plus accessibility scans of 69 screens. Each run counted taps, typing and scrolling against the shortest possible path.
        </P>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="bg-site-surface border border-site-border rounded-xl px-5 py-5">
            <h3 className="text-sm text-site-secondary font-medium mb-2">The weekly loop</h3>
            <p className="text-3xl font-bold text-site-ink mb-2">1.0–1.1×</p>
            <p className="text-sm text-site-secondary leading-relaxed">Plan, shop, prep, schedule and eat ran at or near the shortest path. I left the layout alone.</p>
          </div>
          <div className="bg-site-tint rounded-xl px-5 py-5 border border-site-accent/30">
            <h3 className="text-sm text-site-secondary font-medium mb-2">The recipe editor</h3>
            <p className="text-3xl font-bold text-site-ink mb-2">2.2–2.5×</p>
            <p className="text-sm text-site-secondary leading-relaxed">Creating a recipe or changing an amount took more than twice the effort it needed. That&apos;s where the work went.</p>
          </div>
        </div>
        <div className="overflow-hidden rounded-xl border border-site-border mb-3">
          <table className="w-full text-left">
            <caption className="sr-only">Before and after, on the same scripted journeys</caption>
            <thead className="bg-site-tint">
              <tr>
                {["Measure", "Before", "After"].map((h) => (
                  <th key={h} scope="col" className="px-4 py-2.5 text-xs font-semibold text-site-secondary">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-site-border">
              {[
                ["Create a recipe with 3 ingredients", "26 taps", "19 taps"],
                ["Change one ingredient's amount", "10 taps, saved the wrong amount", "5 taps"],
                ["Recover a mistaken delete", "Not possible", "1 tap (Undo)"],
                ["Add a variant", "10 taps", "8 taps"],
                ["Accessibility issues, dark mode", "2,885", "67"],
                ["Accessibility issues, light mode", "3,321", "287"],
                ["Controls with no accessible name", "46", "0"],
                ["Tap targets under 24 px", "310", "74"],
                ["Unrequested calls to the USDA food database", "12", "0"],
              ].map(([measure, before, after]) => (
                <tr key={measure} className="align-top">
                  <th scope="row" className="px-4 py-3 text-sm font-medium text-site-secondary">{measure}</th>
                  <td className="px-4 py-3 text-sm text-site-secondary">{before}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-site-ink">{after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-site-muted mb-5 max-w-2xl">I re-ran the same journeys and scans after each of three rounds of fixes, so every “after” is measured.</p>
        <Fold title="How I set the bar, and the decisions it drove">
          <P>
            I started from NN/g&apos;s idea of <Src id="nngCost">interaction cost</Src> and set my own limits: 1.5 times the shortest path for frequent tasks, twice for occasional ones. Findings were checked against NN/g, Material 3 and WCAG 2.2.
          </P>
          <Points items={[
            { title: "Left the weekly loop alone", body: "I liked that flow, so I set a rule before the audit: change it only with both a cited guideline and measured evidence. The numbers said it was fine." },
            { title: "Fixed wrong amounts before slow ones", body: "Reusing a saved ingredient copied its amount from another recipe over the one you typed. A fast editor that saves the wrong number is worse than a slow one." },
            { title: "Undo for small deletes", body: "Deleting an ingredient or a variant shows Undo and puts it back in place. Deleting a whole recipe still asks first, because that's rare and costly." },
            { title: "Kept the privacy promise literal", body: "Some screens quietly sent ingredient names to the USDA database. Now the app searches only when asked, says what it sends, and remembers what it already knows." },
            { title: "Fixed contrast at the source", body: "Most failures came from faded text. Changing the shared text colors cleared over 90% of the issues without moving a thing." },
            { title: "Left the brand green open", body: "White on the green buttons measures 3.0 to 3.2:1. That's a brand decision, so I flagged it instead of quietly changing it." },
          ]} />
        </Fold>
      </Section>

      <Section id="metrics" label="Measuring Success" title="What I'd measure and why it matters.">
        <P>
          There&apos;s no data from other users yet, so there are no results to report. The first number I&apos;d watch is how many people prep again the next week.
        </P>
        <P>My hypothesis: people who can see their food and its freshness, and give it a day, will waste less and prep again.</P>
        <Fold title="All the metrics I'd watch">
          <Metrics groups={[
            { category: "Activation", metrics: [
              ["First batch logged", "The app has nothing to show until there's food in it. I expect this to predict a return in week 2, and I'd check."],
              ["First meal scheduled", "Shows that someone made it through the whole loop once."],
              ["Shopping list finished", "Tests the handoff from plan to prep."],
            ] },
            { category: "Engagement", metrics: [
              ["Meals prepped per week", "Shows whether the app fits how people already cook."],
              ["Meals eaten as scheduled", "If this is low, the calendar isn't helping."],
              ["Swaps", "Some are healthy. A lot would mean the plan is wrong."],
            ] },
            { category: "Retention", metrics: [
              ["Weekly return", "The main number, set against the 7% Day-30 average (Adjust, 2023)."],
              ["Prep cycles finished", "I'd test whether a second cycle is where a habit starts to show."],
              ["Active weeks in the last 30 days", "Separates a steady user from a busy first week."],
            ] },
            { category: "Product quality signals", metrics: [
              ["Share of meals that expire", "The problem the app exists to prevent."],
              ["Meals moved or abandoned", "A moved meal means the plan adapted. An abandoned one means it didn't."],
              ["Time from prep to first scheduled meal", "A long gap points to friction in scheduling."],
            ] },
          ]} />
        </Fold>
        <Fold title="Potential revenue paths">
          <Rows items={[
            ["Household plan", "Shared food and split servings. It needs accounts and a server, so it's also the first thing with a real cost."],
          ]} />
        </Fold>
      </Section>

      <Section id="next" label="What's Next" title="Next priorities and what building this taught me.">
        <Priorities items={[
          { title: "A few people who already prep", priority: "High", body: "Four weeks, real kitchens. Do they come back to plan week two, and does less food go to waste?" },
          { title: "Better coverage estimates", priority: "Medium", body: "“Covered through” should account for meals already scheduled, and leave out the frozen batch you're saving for later." },
          { title: "Sharing with a household", priority: "Medium", body: "Two people, one fridge, split servings. It needs accounts, so the version for one person has to prove itself first." },
        ]} />
        <Lessons items={[
          ["Name the main object early", "Once the batch was at the center, arguments about what each screen should show mostly settled themselves."],
          ["A slower step can be the right one", "Finishing the shopping list before prep looks like friction. It's what keeps the rest of the app true."],
          ["Good records make good metrics", "Because a batch knows its servings, dates and days, the numbers I'd want to measure were already there."],
        ]} />
      </Section>
    </CaseStudy>
  );
}
