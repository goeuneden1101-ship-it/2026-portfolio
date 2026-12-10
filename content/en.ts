import type { Bubble, Definition, Dictionary } from "./types";

// Placeholder copy from Figma is kept as is, to be replaced by the author.
const role = (value: string): Definition => ({ label: "My role", value });
/** Home card details, as in the ProjectCard component in Figma */
const cardMeta = (role: string, scope: string, type: string, industry: string): Definition[] => [
  { label: "My role", value: role }, { label: "Scope", value: scope },
  { label: "Type", value: type }, { label: "Industry", value: industry },
];
const bubble = (text: string): Bubble => ({ text, name: "User A", detail: "26, Student" });
const sampleQuote = "As a employee, I want to save time and money looking for available parking spots.";
const interviewIntro =
  "I interviewed [N] admins / CS team members about how they handled reports. Three things stood out:";
/** Project 03 "screens" toggle, as on the original page */
const scope = { label: "Scope", value: "Strategy,\nUI/UX Design,\nResearch" };

// Memoji avatars for the project 01 chat bubbles, cropped as in Figma
const avatar = (name: string) => `/images/project-01/avatars/${name}.webp`;
const avatars = {
  interview: [avatar("interview-1"), avatar("interview-2"), avatar("interview-3")],
  impact: [avatar("impact-1"), avatar("impact-2"), avatar("impact-3")],
};

const noShow = {
  type: "vertical" as const,
  subtitle: "Edge case: when the trainer doesn't show up",
  body: [
    "If the trainer doesn't open the room on time, students who paid in advance are **refunded automatically**",
    "Trainers judge student no-shows; the system handles trainer no-shows",
    "Who decides depends on who was at fault, which makes this the strongest judgement point in the case",
  ],
};
const refundPoints = [
  "In paid lessons, students pay in advance and wait",
  "Payment time, entry time and payment status for each student",
  "Students request a refund, and the trainer approves or declines it",
  "A no-show label gives evidence for the decision; the trainer has the final say",
  "Result statuses: Approved, Request refund, Declined, Refunded",
  "Trainers can DM a student directly",
];

export const en: Dictionary = {
  siteTitle: "Goeun — Product Designer",
  siteDescription: "Product Designer for AI-powered apps and the internal tools behind them",
  nav: {
    label: "Main", work: "Work", about: "About", cv: "CV", contact: "Email", language: "Language",
  },
  home: {
    hero: {
      before: "Product Designer for ", accent: "AI-powered", after: " apps",
      line2: "and the internal tools behind them",
    },
    intro:
      "Product designer working across consumer apps, internal tools and the web: from an AI voice language-learning app and its admin systems to client websites at a London design agency.",
    password: { label: "Password", placeholder: "Type password..", submit: "Open", close: "Close", wrong: "Wrong password. Try again." },
    timeLabel: "Seoul and London time: pick one to switch to light or dark mode for its time of day",
    cards: [
      {
        slug: "admin-dashboard", badge: "❤️ See More", company: "Hilokal", title: "A safer community, with a fair way back",
        summary:
          "Redesigned how admins handle user reports — evidence in one view, graduated actions from warnings to IP bans, and in-app appeals — so decisions got faster and wrongly blocked users had a way back.",
        meta: cardMeta("Lead Product Designer", "Strategy, UI/UX Design, Research", "Internal tool · Web", "Edu-tech"),
        media: "homeAdmin",
      },
      {
        slug: "ai-onboarding", badge: "❤️ See More", company: "Hilokal", title: "Getting nervous beginners into their first AI-voice room",
        summary:
          "Redesigned onboarding around AI speaking practice and fixed a sign-up flow that was losing user data — raising completion from 45% to 88%.",
        meta: cardMeta("Lead Product Designer", "Research, UI/UX Design", "Mobile app", "Edu-tech, B2C"),
        media: "homeOnboarding",
      },
      {
        slug: null, locked: "bean-system", badge: "🔒 Need Password", company: "Hilokal", title: "From lessons to payouts, in one place",
        summary:
          "Designed the tutor dashboard that connects lessons, earnings, balance and withdrawals, so tutors could see exactly what they'd earned and how to get paid.",
        meta: cardMeta("Lead Product Designer", "Research, Strategy, UI/UX Design", "Tutor dashboard · Web", "Edu-tech"),
        media: "homeBean",
      },
      {
        slug: null, badge: "⏳ Upcoming", company: "LMC", title: "Web designs for Clients in London",
        summary:
          "Designed 15+ marketing websites for clients in wealth management, e-commerce, gaming and more — from visual direction to responsive layouts.",
        meta: cardMeta("Web Designer", "Visual Design, Web Design", "Client websites · Agency", "Wealth management, gaming, retail, etc.."),
        media: "homeWeb",
      },
    ],
  },
  projects: {
    "admin-dashboard": {
      // Translated from the Korean copy in the "case study v2-storytelling" frame in Figma
      title: "A safer community,\nand a fair way back",
      summary:
        "Every day on Hilokal, people who have never met talk to each other by voice. This project was about building tools for the people who protect those conversations: the admins. From judging a report, to letting people know, to putting things right when a decision was wrong, I redesigned the whole process as one flow.",
      meta: [
        role("Lead Product Designer"),
        { label: "Team", value: "1 PO\n2 Back-end dev\n2 Front-end dev" },
        scope,
        { label: "Duration", value: "2 months" },
      ],
      hero: "adminHero",
      sections: [
        {
          layout: "overview",
          blocks: [
            {
              type: "row", title: "Context",
              body:
                "For someone learning a language, the moment that takes the most courage is speaking to a stranger for the first time. Hilokal is a voice language-exchange platform built for that moment, so what mattered most here was **trust**.\n\nAs the community grew, so did the things that shook that trust: **fake accounts, abusive language, explicit conversations,** and **attempts to lure users off the platform**. Users pressed the report button, and those reports kept admins from going home.",
            },
            {
              type: "row", title: "Challenge",
              body:
                "A report was never just a notification. It was a decision about whether to block someone's account, and getting it wrong meant pushing out a user who had done nothing wrong. Yet admins were making these decisions with scattered information, and it took them a long time.",
            },
            {
              type: "feedback", title: "Through interviews with admins,\nI framed the problem as three questions.",
              body:
                "The goal was clear: help admins judge fairly and act quickly, while leaving wrongly blocked users a way back. These three became the backbone of the story: **judge, act, recover**.",
              bubbles: [
                {
                  text: "What evidence do I need to decide whether a warning is enough, a block is needed, or I can let it go?",
                  name: "Admin", detail: "Led to decision 1 (Judge)", avatar: avatars.interview[0],
                },
                {
                  text: "Once I've decided, how can I handle the follow-up efficiently?",
                  name: "Admin", detail: "Led to decision 2 (Act)", avatar: avatars.interview[1],
                },
                {
                  text: "How can a wrongly blocked user come back?",
                  name: "Admin", detail: "Led to decision 3 (Recover)", avatar: avatars.interview[2],
                },
              ],
            },
          ],
        },
        {
          layout: "plain",
          blocks: [
            {
              type: "chapter", number: "1", title: "Judge — the evidence on one screen",
              body: "The first thing I reworked was the screen admins see first. The key was to show, at a glance, the evidence for judging how far a user can be trusted.",
            },
          ],
        },
        {
          layout: "section",
          blocks: [
            {
              type: "horizontal", title: "1-1. Report list and user summary card", media: "adminSummary",
              body:
                "I put a summary card for the selected user above the report list. Activity numbers sit below the basic details, and the counts of blocks, reports and kicks are highlighted in red, so risk signals stand out without opening another screen.\n\n> ***GPT Demo — a staging experiment**\nTS in the table is the trust score, a value that combines signals such as report, block and kick counts, suspicious IPs, harmful messages and transcripts of voice conversations. GPT Demo used this score and the chat history to recommend whether a warning, a restriction or a block fitted best. It was only tested on staging and never released. AI only organises the evidence; the final decision is always the admin's.",
            },
            {
              type: "horizontal", title: "1-2. Expanding the list of reporters", media: "adminReporters",
              body:
                "Reports rarely come from just one person, so I decided to show the reporters as well. Expanding Reporters shows each reporter's **trust score, report type, reason and evidence**. This lets admins weigh each report differently, rather than taking reports from low-trust users or retaliatory reports at face value. As each report is handled, its button changes wording and colour, so it's clear how far along you are.",
            },
            {
              type: "horizontal", title: "1-3. User history panel", media: "adminHistory",
              body:
                "When admins need to look deeper, they open History. In one panel they can hear the voice recording from the moment of the report for context, and check the chat log screened by AI for harmful content, past reports and accounts sharing the same IP.\n\nThere was more than one admin, so every action is recorded, such as 'Blocked by [admin name]', showing who did what and when. That way a wrong decision can be traced back, and an admin picking up a case never handles it twice.",
            },
            {
              type: "horizontal", title: "1-4. Action menu and duration", media: "adminActions",
              body:
                "Once the judgement is made, admins choose an action to fit the situation: **from a warning message, to restricting features such as messages or voice, to an ID block or an IP block**, with durations from one day to permanent.\n\nThe reason for steps instead of a single block button was simple. If admins can choose an action that matches the size of the offence, a wrong judgement does less harm. And rather than scattering these actions across separate buttons, I gathered them into one action menu. Every action is chosen from the same place, and a new action only needs one more item in the menu.",
            },
          ],
        },
        {
          layout: "plain",
          blocks: [
            {
              type: "chapter", number: "2", title: "Act — from block to notification in one flow",
              body: "The work didn't end once an action was taken. Reporters had to be told the outcome, and that was slowing everything down.",
            },
          ],
        },
        {
          layout: "section",
          blocks: [
            {
              type: "horizontal", title: "2-1. Toast after a block", media: "adminToast",
              body:
                "So I joined blocking and notifying into one flow. After a block, the status in the list changes to ID Blocked and a toast appears. From there, admins can undo the block straight away with Undo, or press Message to Reporters to go straight to notifying.",
            },
            {
              type: "horizontal", title: "2-2. Choosing a follow-up message template", media: "adminTemplates",
              body:
                "In the message window, admins select several reporters at once and choose a template that matches the action taken (Warn, Temporarily Kick, Permanently), which fills in the message automatically. They can also write it themselves.",
            },
          ],
        },
        {
          layout: "plain",
          blocks: [
            {
              type: "chapter", number: "3", title: "Recover — a way back from a wrong decision",
              body: "However careful admins are, a judgement can be wrong. So restricted users needed a way back too.",
            },
          ],
        },
        {
          layout: "section",
          blocks: [
            {
              type: "horizontal", title: "3-1. Restriction notice and appeals", media: "adminRestriction",
              body:
                "Restricted users first learn **what was blocked, why and until when**. When voice is restricted, a popup shows the duration and reason; when sign-up is blocked, users are told when they can sign up again. Both screens also offer a way to contact the team, and users can attach evidence such as screenshots when they do.",
            },
            {
              type: "horizontal", title: "3-2. Appeal message thread", media: "adminThread",
              body:
                "The conversation with the user and the evidence they attached continue in one thread. Each reply shows the name of the admin who sent it, such as Moderator1, and who read it is recorded in Read_by. Even when several admins share an appeal, it's clear who has checked and replied to what.",
            },
          ],
        },
        {
          layout: "overview",
          blocks: [
            {
              type: "feedback", title: "Impact",
              body:
                "Admins said handling a report took far less time, and users said they liked hearing back sooner after reporting. With evidence, history and actions in one place, everything **from judgement to notification** finally became one flow.",
              bubbles: [
                { text: "Handling reports is so much faster now!", name: "David (Admin)", avatar: avatars.impact[0] },
                { text: "I can see everything I need at once, so it's easier to decide.", name: "Lorna (Admin)", avatar: avatars.impact[1] },
                {
                  text: "I love getting a quick update on what happened after I report! Talking with the team is easy, so I trust it more.",
                  name: "Mila (User)", avatar: avatars.impact[2],
                },
              ],
            },
            {
              type: "row", title: "Reflection",
              body:
                "Looking back, some things could have been better. I brought the way into every action together in one menu, but not what came after. Writing a reason, setting a duration and keeping a record were built separately for each action, so even within one system the duration options differed between screens. Approvals followed the same structure, too (receive a request, review it, decide with a reason, keep a record), yet they were built with yet another pattern.\n\nIf I designed it again, I would go beyond the entry point and **bring statuses, reasons and history into one shared pattern** for the whole flow. New actions or requests could then sit on the same framework without new screens, and admins would only need to learn one way of working: a platform rather than a set of features.\n\nThe last open question is GPT Demo. AI organised the report and history and recommended a warning, a restriction or a block, with the final decision left to the admin. It reached staging tests but was never released, so its real effect was never measured. Had it continued, I would have wanted to look at two things first: how often admins accepted the AI's recommendation as it was, and whether the time to reach a decision actually went down. **Checking that the principle of AI organising the evidence and people making the decision holds up in real operations** would have been the next chapter of this project.",
            },
          ],
        },
      ],
    },

    "bean-system": {
      title: "From lessons to payouts, in one place",
      summary:
        "Designed a monetisation flow from scratch, where trainers understand and withdraw their earnings and admins approve the payouts",
      meta: [
        role("Lead Product Designer"),
        { label: "Team", value: "1 PO, 2 developers, 1 trainer" },
        scope,
        { label: "Duration", value: "2–3 months" },
      ],
      hero: "beanHero",
      sections: [
        {
          layout: "overview",
          blocks: [
            {
              type: "row", title: "Context",
              body: [
                "With paid lessons and gifts, students could now pay trainers in Beans",
                "Beans only meant something if trainers could turn them into real money",
                "Without a way to check and withdraw earnings, trainers had no reason to open paid lessons",
                "0→1: a feature that didn't exist before",
              ],
            },
            {
              type: "row", title: "Challenge",
              body: [
                "The whole money flow had to be built from scratch: earn → check → withdraw → approve → pay out ✅",
                "Trainers were in different countries (Korean bank accounts, overseas accounts, PayPal) ✅",
                "Sensitive information had to be collected for tax reporting ✅",
                "Money flowing back, such as refunds, had to be handled too ✅",
                "Trainers found it hard to check their own balance ✅",
              ],
            },
            {
              type: "row", title: "Goal",
              body: "Help trainers understand what they earned and from what, withdraw it easily, and let admins pay out safely",
            },
          ],
        },
        {
          layout: "plain",
          blocks: [
            {
              type: "feedback", title: "Interviews", body: interviewIntro,
              bubbles: [
                bubble("I can't tell how far along my withdrawal is"),
                bubble("Students need a way to get a refund"),
                bubble("I want to know how my lessons are going"),
              ],
            },
          ],
        },
        {
          layout: "section",
          blocks: [
            { type: "heading", title: "Decision 1 — Understand earnings at a glance (trainer dashboard)" },
            {
              type: "horizontal", title: "1-1. Main dashboard", media: "beanDashboard",
              body: [
                "Monthly view",
                "Earnings and status by lesson (Pending, Approved)",
                "Beans Earned and Bean Balance",
                "Supporter ranking and gift history (requested in interviews)",
                "Lesson stats: subscribers, speakers, participants, duration, time spoken, time listened (a need found in interviews)",
              ],
            },
            {
              type: "horizontal", title: "1-2. Iteration: Beans Owed → Bean Balance", media: "beanBalance",
              body: [
                "Expanding \"Reporters (3/5)\" shows each reporter's trust score, category, reason and evidence",
                "Each report can be **confirmed or ignored**",
                "Why [ ]: e.g. to filter out low-trust or retaliatory reports",
              ],
            },
          ],
        },
        {
          layout: "section",
          blocks: [
            { type: "heading", title: "Decision 2 — Withdraw from any country" },
            {
              type: "horizontal", title: "1-1. Withdrawal request modal", media: "beanDashboard",
              body: [
                "Enter the Beans to withdraw, see the balance, and convert to dollars automatically",
                "Choose PayPal, a Korean bank account or an overseas account",
                "Explains why tax information is needed, and masks the last digits",
                "The button activates only once the form is complete",
              ],
            },
            {
              type: "horizontal", title: "1-2. Request complete, withdrawal history", media: "beanBalance",
              body: [
                "Sets the expectation that it \"takes about 30 days\"",
                "Why 30 days: the internal settlement cycle",
                "Withdrawal history and status: Pending, Approved, Declined (interview request: show progress)",
                "Deposit date tooltip: it may take a few more days depending on the payout method",
              ],
            },
          ],
        },
        {
          layout: "section",
          blocks: [
            {
              type: "vertical", title: "Decision 3 — Fair refunds too", subtitle: "Student details, refund requests",
              media: "beanModal", body: refundPoints,
            },
            { ...noShow, media: "beanModal" },
          ],
        },
        {
          layout: "section",
          blocks: [
            {
              type: "vertical", title: "Decision 4 — Admins approve payouts safely",
              subtitle: "Admin withdrawal list, account details modal", media: "beanModal",
              body: [
                "Request date, name, teaching language, requested amount (dollars and Beans)",
                "Check account details in a modal, then approve or decline",
                "Previous and next buttons allow continuous review without closing the modal",
                "Checkboxes for bulk selection",
                "When declined, trainers only see the Declined status; showing the reason was not built at this early stage (covered in the reflection)",
              ],
            },
          ],
        },
        {
          layout: "overview",
          blocks: [
            {
              type: "feedback", title: "Colleague Feedback", body: interviewIntro,
              bubbles: [bubble(sampleQuote), bubble(sampleQuote)],
            },
            {
              type: "row", title: "Outcome",
              body: [
                "For the first time, trainers could check their earnings and request withdrawals themselves in the app",
                "The flow for students and trainers to exchange money through paid lessons launched without major issues",
                "Admins could review payout requests in one place",
                "Trainers could check their withdrawal history on the balance screen (no metrics available, so summarised as qualitative outcomes)",
              ],
            },
            {
              type: "row", title: "Reflection",
              body: [
                "Not showing the reason for a decline — trainers couldn't tell why they were declined or what to fix. If I redesigned it, I would add quick buttons for frequent reasons and guidance on reapplying, as in case 01",
                "Link to case 01: approving withdrawals followed the same structure, \"request → review → decision with a reason → record\"",
              ],
            },
          ],
        },
      ],
    },

    "ai-onboarding": {
      // Copied from the original case study at dlrhdms08.dothome.co.kr/Hilokal.html
      title: "Redesigned Onboarding UX to Reduced Drop-Off Rate of New Users",
      meta: [
        role("Product Design Lead & UX/UI Design"),
        { label: "Team", value: "David(PO)\nJonathan, Hyojin, Roy(Back-end dev)\nGunwoo, Michel(Front-end dev)" },
        { label: "Duration", value: "2 months" },
        { label: "Industry", value: "Edu-Tech\nB2C" },
      ],
      hero: "onboardingHero",
      sections: [
        {
          layout: "overview",
          blocks: [
            {
              type: "row", title: "About Project",
              body: "HiLokal - It’s a platform for language learners who are looking for language partners to exchange and practice their speaking skill in voice rooms.",
            },
            {
              type: "row", title: "Problem",
              body: "While new users are in the onboarding process, more than 45% of them don’t complete the process and leave the platform, leading to user frustration, inefficient and long onboarding journey",
            },
            {
              type: "row", title: "Objective",
              body: "Create user engagement to help new users get to the value\n- Increase the conversion rate of the final stage of the onboarding funnel\n- Increase the rate of user engagement during the onboarding process",
            },
            {
              type: "row", title: "Impacts",
              body: "Up to 88% of new users now complete onboarding\n- Final registration rate up 28%\n- New users reaching the aha moment up 12%",
            },
          ],
        },
        {
          layout: "stack",
          blocks: [
            { type: "stage", number: "1", title: "Solutions" },
            {
              type: "solution", title: "1-1. Friendly Onboarding",
              body: "The onboarding process is designed to be user-friendly and engaging, ensuring that new users feel confident while navigating the app for the first time. By utilizing animated UI screens, we provide clear guidance on how to use the app.",
              frames: [{ media: ["onboardingWelcomeBefore", "onboardingWelcome"], labels: ["Before", "After"], background: "#f9eade" }],
            },
            {
              type: "solution", title: "1-2. AI Implement (STT)",
              body: "Speech-to-text (STT) functionality has been integrated to enhance accessibility and ease of communication within the app. This feature allows users to effortlessly convert spoken language into text, which can then be used in conversations or saved as notes. The integration of AI helps improve the efficiency of communication for all users, including those with hearing impairments or language barriers.",
              frames: [{ media: ["onboardingStt1"] }, { media: ["onboardingStt2"] }],
            },
            {
              type: "solution", title: "1-3. Personalization",
              body: "The design incorporates personalized elements based on user preferences and behavior. By analyzing insights from user interviews and feedback, we crafted personas to represent different user types. These personas informed the app’s design, ensuring that each user’s experience is tailored to their specific needs and pain points",
              frames: [{ media: ["onboardingTutors", "onboardingClubs"] }],
            },
            {
              type: "solution", title: "1-4. Tooltips",
              body: "Tooltips are strategically placed throughout the app to provide quick, contextual help to users. They offer valuable guidance and explanations without disrupting the user flow, making it easy for users to understand different features and elements of the app as they use it. This ensures a more intuitive experience for both new and returning users.",
              frames: [{ media: ["onboardingTooltips", "onboardingTooltips2"], background: "#f9eade" }],
            },
          ],
        },
        {
          layout: "stack",
          blocks: [
            { type: "stage", number: "2", title: "UX Research" },
            {
              type: "horizontal", title: "Benchmarking", media: "onboardingBenchmarking",
              body: "To compare and gain more insights into onboarding UX, I started collecting other similar applications that are good examples.\n\nInsight keywords:\n- User value pages\n- Progress indicator bars",
            },
            {
              type: "horizontal", title: "User Flow Diagram", media: "onboardingFlowDiagram",
              body: "To see how many actions and pages our competitors have compared to our app, I created a user flow diagram with actual screens. This allowed us to clearly compare which parts of our onboarding process involve unnecessary actions and pages.\n\nInsight keywords\n- Unnecessary screens in our app\n- Simple and easy signup process in other apps",
            },
            {
              type: "vertical", title: "User Journey Map", media: "onboardingJourney",
              body: "To ensure stakeholders understand the specific moments where users struggle and feel frustrated, I created a user journey map that includes the emotions and frustrations users experience at each screen.",
            },
            {
              type: "horizontal", title: "User Interview", media: "onboardingInterview",
              body: "Before starting ideation, I conducted more than 10 user interviews first to gather their basic background, ultimate needs, and pain points in their life. And additionally, I walked through with them to see the first impression of our app.\n\nInsight keywords\n- Challenges in adapting to new technology\n- Concerns about interacting with new people",
            },
            {
              type: "horizontal", title: "User Testing (Think-aloud)", media: "onboardingTesting",
              body: "More than 6 user tests were conducted using the think-aloud method to capture users' spontaneous thoughts, reflecting their immediate needs and pain points. I also tested the final designs before implementation to allow for further iteration.\n\nInsight keywords\n- Data loss on a specific page\n- Searability for a list of languages & levels\n- UX writing on signup CTA",
            },
            {
              type: "cards", title: "Insights Summary",
              items: [
                { mark: "💌", title: "User Value Delivery", body: "Highlighting a user value section with the core features and benefits users get from the app" },
                { mark: "🎨", title: "Friendly Illustration", body: "Utilizing interactive and intuitive illustrations to enhance user engagement" },
                { mark: "⚙️", title: "Optimized User Flow", body: "Removing unnecessary screens helps new users reach their goals faster, saving them time" },
                { mark: "🔎", title: "Not Searchable", body: "Users struggled to find native and target languages by typing keywords into the list" },
                { mark: "✍🏻", title: "Unwelcoming UX Writing", body: "Introverted or beginner users hesitated upon seeing the 'Join' button text when entering voice rooms." },
                { mark: "💦", title: "Data Loss through OAuth", body: "Users signing up with OAuth on the login page skip the entire onboarding process and lost the stored data." },
              ],
            },
          ],
        },
        {
          layout: "stack",
          blocks: [
            { type: "stage", number: "3", title: "Define" },
            {
              type: "vertical", title: "Persona", media: "onboardingPersona",
              body: "Based on insights from interviews to identify and understand our target users, I created 4 personas that detail their backgrounds, needs, and pain points, which I shared with our product team. I categorized the personas into 4 roles—speaker, listener, teacher, and student—to clarify their specific needs and challenges.",
            },
            {
              type: "cards", title: "Define Problems", variant: "step",
              items: [
                { mark: "1", title: "Unclear Value & UX writing", body: "Confusing text on CTAs, inappropriate navigation, and ineffective UIs increased confusion among new users" },
                { mark: "2", title: "Poor Usability & Searchability", body: "Spending too much time searching for required information to fill out forms heightened user frustration" },
                { mark: "3", title: "Not Personalized Content", body: "Irrelevant and non-personalized content gave new users the impression that the app was not suited to their needs" },
              ],
            },
          ],
        },
        {
          layout: "stack",
          blocks: [
            { type: "stage", number: "4", title: "Ideation" },
            {
              type: "vertical", title: "User Flow", media: "onboardingUserFlow",
              body: "We restructured the user flow to optimize screens and overall experience by adjusting the order of pages, adding new pages, and creating new flows for improved navigation, ensuring that new users can experience a quick onboarding.",
            },
            {
              type: "vertical", title: "Sketches", media: "onboardingSketches",
              body: "Through sketches, I explored numerous ideas and iterated on them before making design decisions, ensuring thorough consideration of all aspects in each scenario.",
            },
            {
              type: "vertical", title: "Wireframing", media: "onboardingWireframes",
              body: "After finalizing the user flow and screens, we created schematic layouts that define the structure and functionality of each screen.",
            },
          ],
        },
        {
          layout: "plain",
          blocks: [
            // Figma: the band fades in from the page background over its top 12.5%
            {
              type: "gallery", media: ["onboardingFinal2", "onboardingFinal1"], fullBleed: true,
              background: "linear-gradient(to bottom, var(--color-bg), #fceee5 12.5%)",
            },
          ],
        },
        {
          layout: "stack",
          blocks: [
            {
              type: "gallery", title: "Visual assets", columns: 3,
              body: "I contributed to creating visual assets for in-app ads, banners, marketing, and social media content for the product. This included illustrations, iconography, pictograms, and videography.",
              media: [
                "onboardingVisual1", "onboardingVisual3", "onboardingVisual2", "onboardingVisual4", "onboardingVisual5",
                "onboardingVisual6", "onboardingVisual8", "onboardingVisual9", "onboardingVisual10",
              ],
            },
            {
              type: "gallery", title: "Collaboration with Team and External Partners",
              body: "Clear communication and feedback are essential in an agile environment. I regularly collaborated with developers and designers throughout the UX/UI process, ensuring seamless updates and progress. To refresh my perspective and gain new insights, I attended UX research meetups, which helped me gather valuable knowledge that wasn't available within the company.",
              media: ["onboardingCollab1", "onboardingCollab3"],
            },
          ],
        },
        {
          layout: "stack",
          blocks: [
            { type: "stage", number: "5", title: "Impacts" },
            {
              type: "cards", variant: "figure",
              items: [
                { mark: "+28%", title: "Increase in Final Registration Rate", body: "Each stage in the onboarding conversion funnel has increased by over 10%, and the conversion rate of the final stage has gone up by 87%" },
                { mark: "88%", title: "Total Conversion Rate", body: "Up to 88% of new users who downloaded the app completed the onboarding process" },
                { mark: "+12%", title: "User Engagement (Aha Moment)", body: "The number of new users who reach the aha moment, where users realize the value of the app, has increased by 32%, from 20%" },
              ],
            },
          ],
        },
      ],
    },

    "web-designs": {
      // The Figma draft still reuses the project 02 title, summary and sections
      title: "From lessons to payouts, in one place",
      summary:
        "Designed a monetisation flow from scratch, where trainers understand and withdraw their earnings and admins approve the payouts",
      meta: [
        role("Lead Product Designer"),
        { label: "Team", value: "1 PO, 2 developers, 1 trainer" },
        scope,
        { label: "Duration", value: "2–3 months" },
      ],
      hero: "webHero",
      sections: [
        {
          layout: "overview",
          blocks: [
            {
              type: "row", title: "Context",
              body: "Visual and web design for startups and growing brands at LMC, a design agency. I led 15+ projects — from launch websites for new services to redesigns of existing ones.",
            },
            {
              type: "row", title: "Goal",
              body: "Help trainers understand what they earned and from what, withdraw it easily, and let admins pay out safely",
            },
          ],
        },
        {
          layout: "section",
          blocks: [
            { type: "vertical", title: "Decision 3 — Fair refunds too", media: "webLaptop", body: refundPoints },
            { ...noShow, media: "webDevices" },
          ],
        },
      ],
    },
  },
};
