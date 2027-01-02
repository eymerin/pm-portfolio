import CaseStudy, {
  Changes, DecisionMap, Decisions, Demo, Fold, GapCheck, Insight, Lessons, Metrics, Model, P, Points, Priorities, Rows, Section, Src, TargetUser,
} from "@/components/case-study/kit";
import NoTroubleMessageDemo from "@/components/demos/NoTroubleMessageDemo";
import NoTroubleSessionDemo from "@/components/demos/NoTroubleSessionDemo";
import NoTroubleReportDemo from "@/components/demos/NoTroubleReportDemo";
import NoTroubleBuilderDemo from "@/components/demos/NoTroubleBuilderDemo";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  path: "/projects/no-trouble",
  image: "no-trouble",
  title: "No Trouble Case Study",
  description: "A PM case study: No Trouble, guided troubleshooting for support agents. Live and free to try.",
});

// Product facts come from the No Trouble repo (src/data/workflows, README). Recheck them there before changing one.

export default function NoTroubleCaseStudy() {
  return (
    <CaseStudy
      slug="no-trouble"
      what="Guided troubleshooting for support agents. Paste what the customer wrote, answer one question at a time, and finish with a fix or a report engineering can use."
      hook="No Trouble gives a new agent the next question a senior agent would ask."
      built="Built solo. Live on the web, free to try, no account needed."
      stats={[
        { value: "64%", label: "of tech support issues are solved on first contact", source: <Src id="sqm">SQM Group, 2026</Src> },
        { value: "2.7 min", label: "a call spent searching for information, on average", source: <Src id="verint">Verint, 2026</Src> },
        { value: "~1 in 3", label: "agents say they're likely to quit within six months", source: <Src id="verint">Verint, 2026</Src> },
      ]}
      statsLine="When an experienced agent leaves, the order they ask questions in leaves with them."
      three={[
        ["Start from the customer's words", "Paste the message and it suggests where to begin, quoting the sentence that points there. The agent still chooses."],
        ["One question at a time", "Each answer moves the likely causes and picks the next question, the way an experienced agent would."],
        ["The report writes itself", "If it can't be fixed, engineering gets the path, the checks and the causes still standing."],
      ]}
      closing="No Trouble taught me to design for the person after the user. The engineer never opens the app, and the report is the part they judge it by."
    >
      <Section id="problem" label="The Problem" title="The hard part of a ticket is knowing what to ask.">
        <P>
          A support agent covers dozens of things that can break, and customers describe all of them in their own words. The best agents know which question to ask first. That knowledge took years, and it mostly lives in their heads. Everyone else searches, guesses or asks a colleague, while the customer waits.
        </P>
        <Points items={[
          { title: "New agents start from zero", body: "They haven't seen this failure before, so they try things in whatever order comes to mind." },
          { title: "The answer is in a long article", body: "The steps are written down somewhere, in a page nobody can read while a customer is on the line." },
          { title: "Customers repeat themselves", body: "Each new person asks the same questions, because nobody recorded what was already answered." },
          { title: "Escalations arrive half empty", body: "Engineering gets “customer says it's broken” and has to send questions back before any work starts." },
        ]} />
      </Section>

      <Section id="market" label="The Opportunity" title="Support tools manage the ticket. Few guide the thinking.">
        <TargetUser
          who="Newer agents on small software support teams, who handle technical problems without a senior agent beside them."
          body="They have a customer waiting, a problem they haven't seen before, and a good reason not to guess."
          traits={[
            ["Little time", "They need the next question now. An article to read comes second."],
            ["Wide coverage", "Sign-in in the morning, email at lunch, a slow database by three."],
            ["Judged on handoffs", "A complete escalation earns trust. A thin one comes straight back."],
          ]}
        />
        <Fold title="Market detail and how I checked the gap">
          <P>
            Tech support resolves 64% of issues on the first contact, against 71% across call centers (<Src id="sqm">SQM Group, 2026</Src>). In a survey of 1,000 agents, nearly half of calls meant stopping to search for information, for an average of 2.7 minutes a call. Nearly a third of those agents said they were likely to quit within six months (<Src id="verint">Verint, 2026, reported by CX Dive</Src>).
          </P>
          <Points columns={3} items={[
            { title: "Knowledge leaves with people", body: "When a senior agent quits, so does the order they ask questions in. Articles rarely capture that." },
            { title: "Guided flows need setting up", body: "The platforms give you a builder. Someone still has to write the troubleshooting before it helps anyone." },
            { title: "The handoff is an afterthought", body: "Tools route a ticket to engineering. Whether it arrives with enough to act on depends on who wrote it." },
          ]} />
          <div className="mb-5">
            <Rows items={[
              ["Knowledge bases", "Hold the answer once you know what to search for. Working that out is the hard part."],
              ["Ticketing systems", "Track the ticket well. What to ask next is still up to the agent."],
              ["Saved replies and macros", "Speed up the answer. They can't tell you which answer is right."],
              ["Guided-flow platforms", <>The closest fit, built for large teams. Zingtree&apos;s pricing starts at <Src id="zingtree">$36,000 a year</Src>.</>],
            ]} />
          </div>
          <GapCheck
            mine="I've worked both ends of a handoff: in technical support, where I had to work out what to ask, and then as an escalations specialist, where I saw what was missing when a ticket arrived."
            compared="I compared the product pages of Zingtree, Stonly and Zendesk. Zingtree and Stonly both offer guided paths for agents. None of the pages I read mentioned ranking likely causes, or a report written for engineering."
            finding="guided steps exist. The openings are knowing where to start, seeing why, and handing over what you learned."
          />
        </Fold>
      </Section>

      <Section id="insight" label="The Insight">
        <Insight
          quote="An expert's real skill is the order they ask things in."
          body="Senior agents don't know every answer. They know which question rules out the most. So No Trouble teaches the sequence: one question, then the next best one, with the likely causes moving where you can see them."
          harder="Fixing the ticket is half the job. The other half is the ticket you can't fix."
          harderBody="Troubleshooting that ends in “escalate” usually throws away everything learned on the way. If each answer is saved as it's given, a dead end for the agent becomes a head start for engineering."
        />
        <Fold title="How that shaped the strategy">
          <Points columns={3} items={[
            { title: "Start where the customer is", body: "Paste their message, search a symptom or look up an error code. Not sure? Triage asks a few general questions first." },
            { title: "Show the reasoning", body: "Causes rise and fall with each answer, and every check says why it matters. Agents learn the method while they use it." },
            { title: "Nothing gets asked twice", body: "Answers, checks and notes follow the ticket, even when it moves to a different workflow or to engineering." },
          ]} />
        </Fold>
      </Section>

      <Section id="business-case" label="Business Case" title="The design centers on one metric: first contact resolution.">
        <P>
          First contact resolution is the share of problems solved without the customer coming back. For tech support it averages 64%, and SQM finds that each point of improvement brings about a point of customer satisfaction (<Src id="sqm">SQM Group, 2026</Src>). Asking the right question early is the most direct way I know to move it.
        </P>
        <Model
          baseline={{ value: "64%", label: "solved on first contact", source: "SQM Group average for tech support, 2026" }}
          low={{ value: "+1 point", label: "10 fewer customers coming back per 1,000 problems" }}
          high={{ value: "+4 points", label: "40 fewer customers coming back per 1,000 problems" }}
          wrong="newer agents using it solve no more on first contact than newer agents working from the help articles."
          note="The cost side is simple. Everything runs in the agent's browser, including the part that reads a customer's message, so another ticket costs nothing to serve. Shared team workspaces would add the first real hosting cost."
        />
        <Fold title="How each decision connects to a metric">
          <DecisionMap rows={[
            ["Starting from the customer's message", "Time to first useful question", "Less time searching while the customer waits."],
            ["One question at a time", "First contact resolution", "Newer agents rule things out in the order an expert would."],
            ["Reports that write themselves", "Escalations sent back", "Engineering starts on the problem, and the customer isn't asked again."],
            ["Workflows anyone can edit", "Share of tickets with a workflow", "What one agent works out becomes the next agent's starting point."],
          ]} />
        </Fold>
      </Section>

      <Section id="demos" label="Interactive Demos" title="Work a ticket.">
        <P>
          Each one follows the real app&apos;s rules, on made-up tickets. Nothing you tap leaves this page. The full app is live and free to try:{" "}
          <a href="https://no-trouble.vercel.app" target="_blank" rel="noopener noreferrer" className="text-site-accent underline underline-offset-2">open No Trouble</a>.
        </P>
        <Demo
          subtitle="Starting point"
          title="Start from what the customer wrote"
          problem="Customers write “our invoices end up in junk.” The workflow is called “Emails going to spam.” A new agent has to translate before they can search."
          decision="Paste the message and it suggests the workflows that fit, quoting the sentence that points to each. The agent still chooses. When nothing fits, it says so."
        >
          <NoTroubleMessageDemo />
        </Demo>
        <Demo
          subtitle="The session"
          title="One question, then the next best one"
          problem="A long checklist treats every cause as equally likely. Agents run all of it, or skip to the step they remember."
          decision="Each answer moves the likely causes and decides what comes next. Going back undoes an answer and its effect, so a wrong tap never skews the result. If the trail leads elsewhere, the session moves there with everything it knows."
        >
          <NoTroubleSessionDemo />
        </Demo>
        <Fold title="Two more demos: the report and the builder">
          <Demo
            subtitle="Handoff"
            title="An escalation that answers the questions first"
            problem="“Customer isn't getting emails, please look” starts a round of questions. The engineer waits for the agent, and the agent waits for the customer."
            decision="The report asks for what engineering needs for that kind of problem, and can't be copied until it's there. The session fills in the path, the checks and the remaining causes."
          >
            <NoTroubleReportDemo />
          </Demo>
          <Demo
            subtitle="Authoring"
            title="Catch the dead end before an agent does"
            problem="Support leads know their product's problems best, but a branching workflow is easy to break. One missing link strands an agent with a customer on the line."
            decision="The builder checks every path as you edit. Dead ends, loops and steps nobody can reach are listed in plain words, and it won't publish until they're fixed."
          >
            <NoTroubleBuilderDemo />
          </Demo>
        </Fold>
      </Section>

      <Section id="decisions" label="Key Decisions" title="What I chose and why.">
        <Decisions items={[
          { title: "It works on day one", body: "30 workflows, a triage flow and 65 explained errors come built in. An empty builder would have asked a busy team to do the hard part before seeing any value.", tradeoff: "Ready now vs. tailored" },
          { title: "The message stays on the page", body: "A large AI service would handle odder wording. It would also mean sending customers' emails to another company. A small model in the browser keeps them private and costs nothing per use.", tradeoff: "Privacy vs. range" },
          { title: "It suggests, the agent decides", body: "You see up to three workflows, each with the sentence behind it. A wrong guess takes one glance to spot.", tradeoff: "Control vs. speed" },
          { title: "High, medium or low, never a percentage", body: "The likely causes come from rules written into each workflow. “73% likely” would claim a precision that nothing behind it supports.", tradeoff: "Honesty vs. precision" },
          { title: "Every check says why", body: "A reason under each check takes up space. It also keeps checks from being skipped, and teaches the agent something for next time.", tradeoff: "Learning vs. brevity" },
          { title: "“Continue anyway” is allowed", body: "An agent who can't run a check can move on. The report lists only what was done, so skipping stays honest without blocking anyone.", tradeoff: "Flexibility vs. rigor" },
          { title: "Buttons and lists, no drag and drop", body: "Builders like this often use a canvas you drag boxes around. An outline with menus works the same with a mouse, a finger or a keyboard, and the order comes from the links anyway.", tradeoff: "Access vs. visual flair" },
          { title: "No rankings before ten sessions", body: "Insights shows which workflows get escalated most, once there's enough to compare. One bad afternoon shouldn't make a workflow look broken.", tradeoff: "Trust vs. early answers" },
        ]} />
      </Section>

      <Section id="scope" label="Scope & Evolution" title="What the first version had, what waited, and what changed.">
        <P>It had to be useful to one agent with nothing to install, sign up for or connect. Anything that needed a team&apos;s approval first had to wait.</P>
        <Fold title="What it does today">
          <Rows items={[
            ["30 guided workflows", "Across 13 areas, from sign-in and email to slow databases, plus triage for when you don't know where to start."],
            ["Suggestions from a message", "Paste what the customer wrote and get the workflows that fit. It runs in the browser."],
            ["Error library", "65 common errors with causes, checks and fixes, each linked to its workflow."],
            ["Escalation reports", "Plain text, Markdown or JSON, with the path, checks and notes filled in."],
            ["Several tickets at once", "Each session keeps its own ticket number and place, and survives a refresh."],
            ["Workflow builder", "Write, preview, publish, share as a file, and go back to an earlier version."],
            ["Insights", "Which workflows get used, how they end, and where people stop or turn back."],
          ]} />
        </Fold>
        <Fold title="What I left out of it">
          <Rows items={[
            ["Accounts and shared workspaces", "Everything is saved in one browser. Sharing needs accounts, roles and a server, which only pay off once a team wants them."],
            ["Ticketing integrations", "You paste the report across yourself. That works with every ticketing system, including ones I'd never have connected."],
            ["AI that suggests the next step", "The written workflows need to prove useful first. Then there's something to measure AI against."],
            ["Probability scores", "They need real outcomes to learn from, and there aren't enough yet."],
          ]} />
        </Fold>
        <Changes items={[
          ["Workflows learned to hand off to each other", "Each problem began as its own closed path. But a “crash” is often a failed update, and a missing email is often sitting in junk. Now a session can move to another workflow and keep what it has learned."],
          ["One session became several", "Agents rarely work one ticket at a time, and leaving a session used to end it. Each ticket now has its own, and you can switch between them."],
          ["Workflows moved out of the code", "The first ones could only be changed by a developer. They became plain files with automatic checks, and that made the builder possible, so a support lead can write their own."],
          ["The message reader was rebuilt after a fairer test", "The first version used phrases I wrote by hand. It did well on the messages I'd tuned it with and got only 32 of 58 new ones right. Its replacement learned from example messages, and now puts the right workflow first for 80 of 87 it has never seen. AI wrote those messages, so real ones will be harder."],
        ]} />
      </Section>

      <Section id="metrics" label="Measuring Success" title="What I'd measure and why it matters.">
        <P>No support team has used it yet, so there are no results to report. The first number I&apos;d watch in a trial is how many customers don&apos;t need to come back.</P>
        <P>My hypothesis: agents who are shown the next question will solve more problems in one conversation, and the ones they can&apos;t solve will reach engineering complete.</P>
        <Fold title="All the metrics I'd watch">
          <Metrics groups={[
            { category: "Activation", metrics: [
              ["First workflow started in a minute", "An agent mid-ticket won't explore. If the right starting point isn't quick to find, they go back to guessing."],
              ["First session finished", "Reaching a fix or a report is the first proof that the path was worth following."],
            ] },
            { category: "Engagement", metrics: [
              ["Share of tickets worked in a session", "Shows whether it's part of the job or a tool for rare emergencies."],
              ["Steps where people turn back", "A question that sends people back is unclear or in the wrong place. This says which one to fix."],
            ] },
            { category: "Resolution", metrics: [
              ["First contact resolution", "The main number: how many customers don't need to come back. Tech support averages 64% (SQM Group, 2026)."],
              ["Escalations sent back with questions", "The test of the report. If engineering still has to ask, the required fields are wrong."],
            ] },
            { category: "Product quality signals", metrics: [
              ["Suggestions accepted", "How often agents open a suggested workflow. Real messages are the test that made-up ones can't replace."],
              ["Gap between new and senior agents", "If it works, newer agents should close in on senior agents' results."],
            ] },
          ]} />
        </Fold>
        <Fold title="Potential revenue paths">
          <Rows items={[
            ["Free for one agent", "What's live today. It costs almost nothing to run, and one agent can bring it to a team."],
            ["Team plan, per agent", "Shared workflows, approvals and team insights. Priced for small teams that a $36,000 platform doesn't fit."],
            ["Integrations", "Ticket details in and reports out, for teams that have outgrown copy and paste."],
          ]} />
        </Fold>
      </Section>

      <Section id="next" label="What's Next" title="Next priorities and what building this taught me.">
        <Priorities items={[
          { title: "One real support team", priority: "High", body: "A few agents, real tickets, a few weeks. It would test the workflows and the suggestions against wording I didn't choose." },
          { title: "Shared workflows", priority: "High", body: "A lead writes it once and the whole team has it. This is the step from a personal tool to a team product." },
          { title: "Draft a workflow from a solved ticket", priority: "Medium", body: "AI could turn a good resolution into a first draft. The builder's checks and a person would still decide what ships." },
        ]} />
        <Lessons items={[
          ["The handoff is part of the product", "It's tempting to treat “escalate” as the end of the flow. Someone else starts there, and designing for them changed what every earlier step had to remember."],
          ["Content is the product too", "The screens matter less than whether the next question is the right one. Most of the value sits in 30 carefully ordered workflows."],
          ["Test on examples you haven't seen", "A feature that does well on the cases you built it with has only shown that it remembers them. Keeping some examples aside is cheap, and it changed what I shipped."],
        ]} />
      </Section>
    </CaseStudy>
  );
}
