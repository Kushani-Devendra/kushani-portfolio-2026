import type { FigureName } from "./figures";

export interface Credit {
  role: string;
  name: string;
  url?: string;
}

export interface Project {
  id: string;
  title: string;
  tags: string[];
  category: string;
  bg: string;
  accent: string;
  mockup: "mobile" | "tablet" | "desktop";
  year: string;
  /** Built for fun or for my own use; shown in Playground on the home page. */
  playground?: boolean;
  thumbImage?: string;
  /** Plays over the thumbnail on hover. */
  thumbVideo?: string;
  /** Work for a client that asks for care. Shows a "Protected" tag. */
  protected?: boolean;
  brief?: string;
  /** The whole project in one paragraph, under the title. */
  summary?: string;
  client?: string;
  duration?: string;
  role?: string;
  scope?: string;
  overview?: string;
  challenge?: string;
  solution?: string;
  outcome?: string;
  credits?: Credit[];
  tools?: string[];
  liveUrl?: string;
  sections?: CaseSection[];
  takeaways?: { title: string; body: string }[];
}

export interface CaseSection {
  id: string;
  title: string;
  /** Wrap a phrase in **double asterisks** to highlight it. */
  body: string[];
  /** Starts a new stage of the process, named above this section. */
  phase?: string;
  points?: [title: string, text: string][];
  features?: { title: string; text: string; src: string; alt: string }[];
  visual?: FigureName;
  figures?: {
    src: string;
    alt: string;
    /** Width and height in pixels, so the page keeps the space before the image loads. */
    size: [number, number];
    /** Text shown above the image. */
    about?: string;
  }[];
}

export const ALL_PROJECTS: Project[] = [
  {
    id: "upscale-design-system",
    title: "Upscale Design System",
    brief:
      "A design system for finance products, built from the first colour token to the documented React component.",
    summary:
      "I work on component libraries, and I wanted to take a design system through the whole process myself. I took several banking apps apart to see how their design holds together, went deepest on Mercury, and built Upscale from what I learnt, **in Figma and in React**.",
    tags: ["Design System", "React", "TypeScript", "Storybook"],
    category: "Design System",
    bg: "#DDDCF0",
    accent: "#5266EB",
    mockup: "desktop",
    year: "2026",
    playground: true,
    client: "Personal project",
    duration: "Since September 2026",
    role: "Designer and frontend engineer",
    scope:
      "Design tokens, components, documentation, React component library",
    tools: ["Figma", "React", "TypeScript", "Storybook", "Jest", "Claude"],
    thumbImage: "/upscale/components.jpg",
    thumbVideo: "/upscale/walkthrough.mp4",
    sections: [
      {
        id: "challenge",
        title: "Challenge",
        body: [
          "Finance products keep solving the same problems: showing money clearly, moving it safely, and making long lists easy to scan. The details that matter most, like focus rings, screen reader names and loading states, are easy to miss between design and code. I wanted **one system where a designer and a developer find the same answer**.",
        ],
      },
      {
        id: "file",
        title: "File structure",
        body: [
          "The Figma file goes from foundations to components, patterns and finished screens. Every component has its own page with its documentation beside it.",
        ],
        visual: "file-pages",
      },
      {
        id: "tokens",
        title: "Design tokens",
        body: [
          "Primitives hold the raw values, and semantic tokens give each value a job, like the colour of a link. **Components only use the semantic layer**, so a theme can change without touching them.",
        ],
        visual: "tokens",
      },
      {
        id: "applied",
        title: "Tokens in use",
        body: [
          "This is the accounts card, inspected the way a developer would see it. Every colour, gap, corner and text style comes from a token.",
        ],
        visual: "applied",
      },
      {
        id: "components",
        title: "Components",
        body: ["Each level is made from the one before it, so a fix to a small part reaches every screen that uses it."],
        features: [
          {
            title: "Atoms",
            text: "The avatar, like every atom, has its sizes and states designed first.",
            src: "/upscale/avatar.png",
            alt: "Avatar sizes with initials, icon and logo versions",
          },
          {
            title: "Molecules",
            text: "An avatar, a name and an amount make an account row.",
            src: "/upscale/account-row.png",
            alt: "Account rows in default, hover and selected states",
          },
          {
            title: "Organisms",
            text: "The rows, a total and one action make the accounts card.",
            src: "/upscale/account-card.png",
            alt: "Accounts card listing four accounts with a total",
          },
          {
            title: "Main screen",
            text: "The card takes its place on the home screen.",
            src: "/upscale/home.png",
            alt: "Home screen with a sidebar, quick actions, a balance card and an accounts card",
          },
        ],
      },
      {
        id: "documentation",
        title: "Documentation",
        body: [
          "Developers shouldn't have to guess what a button does while it's loading. Each component explains its properties and states, when to use it and when not to, and **what keyboard and screen reader users need**.",
        ],
        visual: "docs",
      },
      {
        id: "code",
        title: "React component library",
        body: [
          "The components are written in React and TypeScript, with the same token names as Figma. While a payment is sending, this button tells screen readers it's busy and **ignores a second click, so the payment can't be sent twice**.",
        ],
        visual: "code",
        figures: [
          {
            src: "/upscale/storybook.png",
            size: [1833, 1296],
            about: "Developers can try every component in Storybook, where an accessibility check runs on each example.",
            alt: "Upscale Design System in Storybook, with the component list on the left, every button style on the canvas and the controls below",
          },
        ],
      },
      {
        id: "maintenance",
        title: "Handover",
        body: [
          "The file records what changed, how a new component gets released and what each version number means, so **someone new can maintain it without asking anyone**.",
        ],
        visual: "governance",
      },
    ],
  },
  {
    id: "melon-box",
    title: "Melon Box",
    brief:
      "A screen recorder for Windows that I built with Claude, because the ones I had kept losing my classes.",
    summary:
      "The recorders I had kept crashing during long online classes, and the recordings went with them. I worked out what a better one had to do, described it to Claude, which wrote the code, and gave feedback on each version. **I run one recorder now instead of two.**",
    tags: ["Windows App", "Built with Claude"],
    category: "Desktop App",
    bg: "#ECEAE5",
    accent: "#FF3B30",
    mockup: "desktop",
    year: "2026",
    playground: true,
    client: "Personal project",
    duration: "Since October 2026",
    role: "Product idea, direction and testing",
    scope: "Requirements, feedback on each version, testing",
    tools: ["Claude", "Electron", "FFmpeg"],
    thumbImage: "/melon-box/thumb.jpg",
    thumbVideo: "/melon-box/walkthrough.mp4",
    sections: [
      {
        id: "challenge",
        title: "Challenge",
        body: [
          "Many of my classes ran past two hours, and some were closer to eight. After an hour and a half one of my recorders was likely to crash, so **I ran two at the same time, in case one of them stopped**.",
        ],
      },
      {
        id: "journey",
        title: "User journey",
        body: [
          "Crashing was the worst of it, but there was a problem at every stage. Each one became something the app had to do.",
        ],
        visual: "melon-journey",
      },
      {
        id: "features",
        title: "Key features",
        body: [],
        features: [
          {
            title: "Safe recording",
            text: "The video is written to disk every second. If the app, Windows or the power fails, everything up to that moment is already saved.",
            src: "/melon-box/recording.png",
            alt: "Melon Box recording in dark mode, showing the time, file size, free space, sound levels, and the Pause and Stop and Save buttons",
          },
          {
            title: "Storage check",
            text: "Resolution, quality and frame rate turn into one number I can judge: the size of an hour of video.",
            src: "/melon-box/settings.png",
            alt: "Record screen with a preview of the screen, the Start Recording button with an estimate of 2.17 GB per hour, and the video and sound settings",
          },
          {
            title: "Built-in editor",
            text: "I can trim, crop and join recordings. Every export is a new file, so the original never changes.",
            src: "/melon-box/editor.png",
            alt: "Melon Box Editor with a video preview, a trimmed timeline, three clips to merge and the export settings",
          },
          {
            title: "Recordings library",
            text: "Recordings stay together with their name, length, date and size.",
            src: "/melon-box/recordings.png",
            alt: "Recordings page with six videos, each with a thumbnail, name, length, date, file size and resolution",
          },
        ],
      },
      {
        id: "bar",
        title: "Floating bar",
        body: [
          "The first floating bar covered too much of the class, so I asked for a smaller one, twice. Now it fades to the time and the stop button while I record, and **it never appears in the video**.",
        ],
        visual: "melon-bar",
      },
      {
        id: "testing",
        title: "Testing",
        body: [
          "From 31 October to 14 December 2026 I recorded 70 hours with Melon Box, and the longest recording ran for 9 hours 40 minutes.",
          "On 2 November a recording came out with no sound, because the app had lost the computer's audio and hadn't noticed. Version 2.4.1 fixed that.",
          "The next day the app stopped responding ten minutes into a recording. **Those ten minutes were already saved**, and I was recording again four minutes later.",
        ],
      },
    ],
  },
  {
    id: "hussle",
    title: "Hussle",
    brief:
      "A time tracker for my freelance work that does the remembering for me, then turns the hours into a timesheet.",
    summary:
      "I freelance in the evenings and at weekends, and I kept forgetting to track my time. Hussle notices client work, suggests what to log, and turns the hours I confirm into a timesheet. I make the decisions and review every stage, and Claude drafts the documents and screens and writes the code. **This page goes from the first research to a clickable prototype.**",
    tags: ["Windows App", "UX Research"],
    category: "Desktop App",
    bg: "#E2D6F8",
    accent: "#6B4FB3",
    mockup: "desktop",
    year: "2026",
    playground: true,
    client: "Personal project",
    duration: "Since November 2026",
    role: "Product owner, UX researcher and designer",
    scope:
      "UX research, interface design, clickable prototype",
    tools: ["Claude", "Mobbin", "HTML and CSS", "Rust"],
    thumbImage: "/hussle/thumb.jpg",
    thumbVideo: "/hussle/walkthrough.mp4",
    sections: [
      {
        id: "challenge",
        title: "Challenge",
        body: [
          "I tracked my hours with the laptop clock, Notepad, ChatGPT and a spreadsheet. If I missed a time, I probably wouldn't remember it later. On one fixed-price project ChatGPT had added up my hours wrong, and **I had gone over my estimate without knowing**.",
        ],
      },
      {
        id: "research",
        phase: "Discover",
        title: "User research",
        body: [
          "Claude interviewed me twice as if I were its customer. Then I wrote a diary of seven work sessions and one month of billing. **Preparing that month's billing took more than five hours**, and I had typed the same hours in four or five places.",
          "The diary misled us once. I had filled in old sessions from Slack timestamps, and Claude concluded that Slack was how I tracked time. I corrected that when I reviewed the findings, before it shaped the design.",
        ],
      },
      {
        id: "competitors",
        title: "Competitor review",
        body: [
          "I compared other time trackers through their screens on Mobbin and their own guides. **None of them did all of it on Windows**: record by itself, keep the data on my laptop and finish with a timesheet.",
        ],
        points: [
          ["Toggl Track and Harvest", "Good timers and billing, but I'd still have to remember to press start."],
          ["RescueTime", "Records by itself, but it's about productivity and not about getting paid."],
          ["Timing", "The closest to what I wanted. It only runs on a Mac."],
          ["Rize", "Records by itself on Windows, but keeps the data in the cloud."],
        ],
      },
      {
        id: "themes",
        title: "Research themes",
        body: ["I grouped the notes from the interviews and the diary. Four themes shaped the product most."],
        points: [
          ["My memory was the tracker", "Around half of one session was a guess, and all of another."],
          ["The same hours in many places", "Each client had their own spreadsheet, form or template."],
          ["Small jobs disappeared", "Booking a meeting or answering a message never felt worth writing down."],
          ["Wrong totals hid a loss", "Scattered notes and bad sums made a project look like it was under its estimate."],
        ],
      },
      {
        id: "personas",
        phase: "Define",
        title: "Personas",
        body: [
          "Two people depend on the hours: the one who logs them and the one who pays for them. The first persona is based on me, and the second on my notes about working with a client, not on an interview.",
        ],
        visual: "hussle-personas",
      },
      {
        id: "journey",
        title: "Journey map",
        body: [
          "I followed one billing month from start to finish. Forgetting to start a timer was only the first problem.",
        ],
        visual: "hussle-journey",
      },
      {
        id: "problem",
        title: "Problem statement",
        body: [
          "**An evening freelancer loses paid time and hours of admin each month, because the work happens in pieces across many tools and tracking it depends on memory.** That led to these questions.",
        ],
        points: [
          ["How might we record the work", "without asking me to remember anything?"],
          ["How might we confirm a day", "in under a minute, when I'm tired?"],
          ["How might we log hours once", "and deliver them in any client's format?"],
          ["How might we show what I'm owed", "and how late it is, at a glance?"],
        ],
      },
      {
        id: "requirements",
        title: "Requirements",
        body: [
          "The answers became a list of requirements, sorted into must, should, could and won't. I reviewed every one, and four rules came out of it.",
        ],
        points: [
          ["Remember for me", "Forgetting was the biggest problem, so recording comes before billing."],
          ["Suggest, then ask me", "I charge for this time. Nothing reaches a client until I agree to it."],
          ["Stay simple", "Clutter puts me off, so a long list of work categories became eight."],
          ["Keep it private", "What it records stays on my laptop. No screenshots and no account."],
        ],
      },
      {
        id: "structure",
        title: "Site map",
        body: [
          "The first plan had six sections. I found it too much, so we cut it to four. Confirming suggestions moved into Today, and timesheets moved into Money, because **making one is a step towards getting paid**.",
        ],
        visual: "hussle-map",
      },
      {
        id: "flows",
        title: "User flows",
        body: [
          "We mapped the main flows before drawing any screens. This one answers the hardest question: how to catch client work on a random day without recording everything I do.",
        ],
        visual: "hussle-flow",
      },
      {
        id: "probe",
        title: "Technical test",
        body: [
          "The idea depends on Windows telling the app what I'm doing, so we tested that with a small program before designing any screens. **A real Google Meet call went unnoticed.** We changed the method, and the next call was picked up within a second.",
        ],
      },
      {
        id: "wireframes",
        phase: "Design",
        title: "Wireframes",
        body: [
          "The wireframes were grey on purpose, so I could judge the order and the wording first. Each numbered note links a decision to its requirement. **This is where I asked for a short guided tour**, because I lose interest when setup feels like work.",
        ],
        figures: [
          {
            src: "/hussle/wireframes.jpg",
            size: [2100, 1400],
            alt: "Grey wireframes of Today, the week, quick add, welcome back, Money and a fixed-price quote",
          },
        ],
      },
      {
        id: "look",
        title: "Visual design",
        body: ["I'll mostly see this app after a day of work, so it had to be soft and calm. I compared options side by side before choosing."],
        features: [
          {
            title: "Moodboard",
            text: "Three directions with the same content. I chose Mochi Milk for light and Night Owl for dark.",
            src: "/hussle/moodboard.jpg",
            alt: "Three visual directions side by side: Mochi Milk with pastels on white, Night Owl in dark plum, and Paper Doodle with ink lines",
          },
          {
            title: "Typography",
            text: "I compared ten rounded fonts in the logo, the title bar and a sentence. Fredoka stayed readable when small, and Nunito is used for the text.",
            src: "/hussle/typography.jpg",
            alt: "Rounded fonts compared in the same Hussle logo, on light and dark, with a small title bar and a sample sentence for each",
          },
          {
            title: "Logo and Mochi",
            text: "Mochi, a sleepy bun, shows what the app is doing. In the logo Mochi is smaller than the name, so the name comes first.",
            src: "/hussle/wordmark.jpg",
            alt: "The Hussle logo with Mochi beside lowercase rounded letters, on white and on dark",
          },
          {
            title: "Colours",
            text: "Pastels are too pale for text, so each has a darker partner. Every pair is checked against WCAG AA contrast.",
            src: "/hussle/colours.jpg",
            alt: "Light and dark themes side by side, with eight pastel colour families and the darker text colour used on each",
          },
          {
            title: "Components",
            text: "Buttons, inputs and time entries were designed as one set, with all their states, before the final screens.",
            src: "/hussle/components.jpg",
            alt: "Part of the component sheet with buttons and their states, inputs and chips",
          },
        ],
      },
      {
        id: "today",
        title: "Final design",
        body: [
          "The wireframe's rows were hard to scan, so each task became one line. I also questioned the title \"Tonight\" when looking at an older day. After studying how calendar apps show dates, **the date became the title**.",
        ],
        visual: "hussle-today",
      },
      {
        id: "features",
        title: "Key features",
        body: [],
        features: [
          {
            title: "Client radar",
            text: "Until I start a timer, Hussle only records activity that matches a client it knows. Then it asks if I want to start.",
            src: "/hussle/radar.jpg",
            alt: "Windows desktop with the Hussle tray menu open, and a message asking to start the timer from 2:10 pm for Client D",
          },
          {
            title: "Welcome back",
            text: "Calls and videos keep counting when my hands are still. If I really left, it asks what to do with the time.",
            src: "/hussle/welcome-back.jpg",
            alt: "Welcome back message for 14 minutes away, with the choices Keep, Discard, Meeting, Break and Assign",
          },
          {
            title: "Quick time entry",
            text: "I type the task, client and time like a note, and see how it was understood before I save.",
            src: "/hussle/quick-add.jpg",
            alt: "Quick add box with Wireframes, a client, a category and 1h30 yesterday 9pm typed on one line, and each part shown as a label below",
          },
          {
            title: "Client timesheets",
            text: "Each client already has a format, so Hussle fills in theirs. The amounts in these screens are samples.",
            src: "/hussle/timesheet.jpg",
            alt: "November timesheet with export options beside a preview listing the date, hours and tasks for each day",
          },
          {
            title: "Fixed-price projects",
            text: "I can see a project going over its hours while there's still time to act.",
            src: "/hussle/fixed-bid.jpg",
            alt: "Fixed-price project showing 92 of 124 hours used, the price, a private hourly rate, three milestones and what the client sees",
          },
        ],
      },
      {
        id: "prototype",
        phase: "Check",
        title: "Clickable prototype",
        body: [
          "Joining the screens together showed a gap the still images had hidden: **Today had no button for adding time by hand**. I also got lost on the deeper pages, so they now show where you are and how to go back.",
        ],
        figures: [
          {
            src: "/hussle/prototype.jpg",
            size: [2184, 1302],
            alt: "Hussle prototype with a list of five test tasks on the left and dashed outlines around everything clickable on the Today page",
          },
        ],
      },
    ],
  },
  {
    id: "kapuli",
    title: "Kapuli",
    protected: true,
    brief: "An app for tour guides, a platform for tour operators, and the website that introduces them both.",
    summary:
      "Kapuli is software for companies that run wildlife and adventure tours. I designed the whole suite: **a mobile app that guides use during a trip, a web platform that operators use to run the business, and a marketing website**. I worked from written requirements with the product owner and the client, and their developers build the products.",
    tags: ["Mobile App", "Web Platform", "Marketing Website"],
    category: "Product Suite",
    bg: "#EFE6DA",
    accent: "#B8431C",
    mockup: "desktop",
    year: "2026",
    client: "Kapuli, through NimiDev",
    duration: "Since November 2025",
    role: "Product designer",
    scope:
      "Wireframes, design system, mobile app design, web platform design, website design",
    tools: ["Figma", "Claude", "Next.js", "Lighthouse"],
    liveUrl: "https://www.kapuli.ai/",
    thumbImage: "/kapuli/thumb.jpg",
    thumbVideo: "/kapuli/walkthrough.mp4",
    sections: [
      {
        id: "challenge",
        title: "Challenge",
        body: [
          "Guides had a phone in their pocket but nothing made for recording a trip. When the client talked to more tour companies, a bigger problem came up in the office: **trips, bookings, payments and guest details were kept in separate places**. The project began as an app and grew into a suite.",
        ],
      },
      {
        id: "working",
        title: "Process",
        body: [
          "Each area started with a requirements document. I studied it, talked through the questions with the product owner, and then designed the flow. I showed the screens to the product owner and the client, took their feedback and improved them. **Some screens went through many rounds.**",
        ],
      },
      {
        id: "wireframes",
        phase: "Guide app",
        title: "Wireframes",
        body: [
          "I set up the design system and drew the main flows in grey before adding any colour. In this first version, a photo, a recording and a note each had their own page with its own save button.",
        ],
        figures: [
          {
            src: "/kapuli/wireframes.jpg",
            size: [1980, 960],
            alt: "Five grey wireframes: home, the menu for adding an entry, and separate pages for a photo, a recording and a note",
          },
        ],
      },
      {
        id: "journal",
        title: "Journal versions",
        body: [
          "The journal is the centre of the app, and it's the screen that changed the most. Each version moved more onto one page, so adding an entry takes fewer steps. **In the final version, one bar takes text, photos and voice.**",
        ],
        visual: "kapuli-journal",
      },
      {
        id: "app-flows",
        title: "App features",
        body: [],
        features: [
          {
            title: "Journal",
            text: "A guide types, takes a photo or talks. Voice notes are turned into text, and everything is saved offline first.",
            src: "/kapuli/app-log.jpg",
            alt: "Journal timeline with a Log a sighting or thought bar, beside the voice recording screen with a Stop and Transcribe button",
          },
          {
            title: "Animal recognition",
            text: "The app tags animals in a photo. A tag opens the registry, with the animal's details and where else it was seen.",
            src: "/kapuli/app-animals.jpg",
            alt: "Photo entry with a tiger tagged P0352, beside that tiger's page in the animal registry",
          },
          {
            title: "Route tracking",
            text: "Entries appear on a map in order. Entries close together are grouped until you zoom in.",
            src: "/kapuli/app-map.jpg",
            alt: "Satellite map with a group of three entries, beside a closer view with the entries numbered along the route",
          },
          {
            title: "Itinerary",
            text: "Days and activities can be dragged into order. AI can suggest a different version, such as a shorter or family-friendly trip.",
            src: "/kapuli/app-itinerary.jpg",
            alt: "Itinerary with three activities on day one, beside the AI enhancement screen with suggested prompts",
          },
          {
            title: "Trip playback",
            text: "After the trip, guests can watch the journal as a story, one entry at a time, or turn it into a short reel.",
            src: "/kapuli/app-play.jpg",
            alt: "Full screen photo of a tiger in play mode with the guide's note under it, beside the app's home page",
          },
          {
            title: "Sharing",
            text: "Guides can send an itinerary as a PDF, or publish a small portfolio site in their own colours.",
            src: "/kapuli/app-share.jpg",
            alt: "PDF export preview of an itinerary, beside the portfolio site builder with colour palettes",
          },
        ],
      },
      {
        id: "brand",
        phase: "Operator platform",
        title: "Brand guidelines",
        body: [
          "The client already had brand guidelines, so I designed the first screens with them. With very large headings, light text and a pink background, they didn't feel like a finished product. **I kept the typeface and the orange, and changed the sizes, weights and background.** The rest of the platform follows these adjusted rules.",
        ],
        visual: "kapuli-brand",
      },
      {
        id: "platform-flows",
        title: "Platform features",
        body: [
          "I designed the platform in July and August 2026. After the first round of feedback, I redesigned the trip, departure and booking pages. These screens use a sample tour company with made-up guests and amounts.",
        ],
        features: [
          {
            title: "Trip builder",
            text: "One trip holds its itinerary, rooms, notes and requirements. Stops can be dragged into a new order.",
            src: "/kapuli/trips.jpg",
            alt: "Patagonia Trek itinerary with one stop being dragged above another",
          },
          {
            title: "Rooms",
            text: "Room inventory and guests are on the same page, so staff can match them by hand or automatically.",
            src: "/kapuli/rooming.jpg",
            alt: "Rooming page with a table of rooms above a table of guests and their assigned rooms",
          },
          {
            title: "Bookings",
            text: "The total, the amount still owed, the guests and everything that happened are in one place.",
            src: "/kapuli/booking.jpg",
            alt: "Booking page showing the subtotal, outstanding amount, confirmed status, guests, timeline and notes",
          },
          {
            title: "Guest list",
            text: "Payment, rooming and paperwork are listed side by side, and the list can be exported.",
            src: "/kapuli/guests.jpg",
            alt: "Guests on Trips table with payment statuses and the export options open",
          },
          {
            title: "Paperwork",
            text: "Guests upload documents such as travel insurance before they leave. Staff approve or reject each one.",
            src: "/kapuli/requirements.jpg",
            alt: "Travel insurance submission with Reject and Approve buttons over a guest's profile",
          },
          {
            title: "Emails",
            text: "Operators can change the emails guests receive, and variables fill in names and links.",
            src: "/kapuli/emails.jpg",
            alt: "Email templates page with a list of emails on the left and the welcome email editor on the right",
          },
        ],
      },
      {
        id: "website",
        phase: "Marketing website",
        title: "Design in code",
        body: [
          "I designed the website in a conversation with Claude instead of in Figma, so every idea was a working page I could scroll and resize. The layout started from a Framer template, and I reworked it as the client gave feedback.",
          "The platform is the main product, so it leads the home page. On phones I took the app out of the opening section and kept only the platform.",
        ],
        figures: [
          {
            src: "/kapuli/site-home.jpg",
            size: [2160, 1500],
            alt: "Kapuli home page on a desktop with the platform and app under the headline, and the phone version showing only the platform",
          },
          {
            src: "/kapuli/site-platform.jpg",
            size: [2160, 1500],
            alt: "Platform page with a section about checkout and a section about the website editor",
            about: "The platform and the app each have their own page. Each section explains one feature beside a small version of the real screen.",
          },
          {
            src: "/kapuli/site-mobile.jpg",
            size: [2160, 1500],
            alt: "App page with a section about recognising animals and a section about the shared journal",
          },
        ],
      },
      {
        id: "handoff",
        title: "Handover",
        body: [
          "My job was the design, not the client's front end. The deadline was close, so I sent finished parts as I went, with placeholder data, and the developers took over from there. **They built the live site, so it differs from the version shown here.**",
        ],
      },
      {
        id: "lighthouse",
        title: "Lighthouse test",
        body: [
          "I tested the live website with Google Lighthouse and analysed the scores. **Accessibility, best practices and SEO all score 100**, on desktop and on a phone. Performance on a phone is the lowest score, so that's the one to improve next. These results are from 16 December 2026.",
        ],
        visual: "kapuli-lighthouse",
      },
      {
        id: "now",
        title: "Release",
        body: [
          "The app is free on iOS and Android. On the platform, the new bookings, settings and guests on trips pages were released in October 2026, along with the email templates. The developers built them straight from the Figma file.",
        ],
      },
    ],
  },
  {
    id: "library-management-system",
    title: "Library Management System",
    protected: true,
    brief: "A platform for a bank's librarian to manage books, members and loans.",
    summary:
      "Commercial Bank of Ceylon PLC has a library for its employees. The system has two sides, a platform for the librarian and a portal for employees, and **this page shows the librarian's side**. We gathered the requirements from the librarian ourselves. I planned the flows, designed the screens in Figma and set up the front end, and I now mentor the intern who builds the rest with Claude.",
    tags: ["Web App", "Enterprise UI"],
    category: "Web App",
    bg: "#E3EBEF",
    accent: "#0083B9",
    mockup: "desktop",
    year: "2026",
    client: "Commercial Bank of Ceylon PLC",
    duration: "Since June 2026",
    role: "UI/UX engineer",
    scope: "Requirements, user flows, design system, web app design, front-end setup, mentoring",
    tools: ["Figma", "Next.js", "shadcn/ui", "Tailwind CSS", "Claude"],
    thumbImage: "/library/thumb.jpg",
    thumbVideo: "/library/walkthrough.mp4",
    sections: [
      {
        id: "challenge",
        title: "Challenge",
        body: [
          "The first requirements document was too basic to design from, and parts of it didn't make sense to us. The deadline was close as well. **We had to learn how the librarian works before we could plan a single screen.**",
        ],
      },
      {
        id: "requirements",
        title: "Requirements",
        body: [
          "We gathered the requirements from the beginning, wrote a new document and polished it. I decided on the flows from what the librarian told us. After the first flows were designed, we showed them to the librarian and I made the changes they needed. **The daily work falls into three areas, and the menu follows them.**",
        ],
        points: [
          ["Books", "The catalogue, its categories and authors, and every physical copy."],
          ["Members", "Applications, memberships and library cards."],
          ["Circulation", "Issuing, returning, the waitlist, active loans and borrowing history."],
        ],
      },
      {
        id: "versions",
        title: "Design versions",
        body: [
          "The early version was close to a wireframe, and it didn't follow the bank's brand guidelines. **I redesigned it to match them**, with the bank's blue in place of purple. I also added covers beside the titles and gave each item in the menu its own colour.",
        ],
        visual: "library-versions",
      },
      {
        id: "system",
        title: "Components",
        body: [
          "I made the components in Figma while I designed the final screens. **The colours and typography follow the same brand guidelines**, and the contrast and focus states are designed to meet WCAG 2.1 AA.",
        ],
        figures: [
          {
            src: "/library/system.jpg",
            size: [2400, 1515],
            alt: "Colours, the Red Hat Display and Manrope typefaces, button states, form fields and a calendar from the design system",
          },
        ],
      },
      {
        id: "specs",
        title: "Component specs",
        body: [
          "Each component has its own specification in Figma. **It lists the parts, properties, states and spacing**, so the developer doesn't have to measure anything. This one is for the dialog.",
        ],
        figures: [
          {
            src: "/library/specs.jpg",
            size: [2400, 2184],
            alt: "Dialog specification with the parts numbered next to their sizes, colours and fonts, and a second drawing with the padding and gaps marked",
          },
        ],
      },
      {
        id: "features",
        title: "Key features",
        body: ["These screens use sample books and members."],
        features: [
          {
            title: "Bulk upload",
            text: "Fill in the Excel template and upload it, or add one book by hand.",
            src: "/library/bulk.jpg",
            alt: "Add New Book page with a template to download and an area for dropping a spreadsheet",
          },
          {
            title: "Copies",
            text: "Each copy has its own record, with its status, condition and location.",
            src: "/library/copies.jpg",
            alt: "Inventory table with copies marked available, reserved, issued, damaged and lost",
          },
          {
            title: "Member approval",
            text: "Employees apply, and the librarian checks the details before approving.",
            src: "/library/request.jpg",
            alt: "Membership application with the employee's details and buttons to reject or approve",
          },
          {
            title: "Membership cards",
            text: "A card can be replaced, suspended, cancelled or marked as lost.",
            src: "/library/cards.jpg",
            alt: "Membership cards table with a menu of actions open on one card",
          },
          {
            title: "Returns",
            text: "Choose the member and the loan fills in. A late return shows in red.",
            src: "/library/return.jpg",
            alt: "Return Book form with a due date in red that says two days overdue",
          },
          {
            title: "Waitlist",
            text: "Send a reminder, then issue or reject the book from the same window.",
            src: "/library/waitlist.jpg",
            alt: "Book reservation details with a link to resend a reminder and a button to issue the book",
          },
        ],
      },
      {
        id: "code",
        title: "Front end",
        body: [
          "The deadline meant we had to start the front end halfway through the design. I set up the project in Next.js with shadcn/ui, using the Figma tokens, and built a few basic pages. **The style guide lists each colour with the class names it has in code**, so the two stay together.",
        ],
        figures: [
          {
            src: "/library/tokens.jpg",
            size: [2238, 1120],
            alt: "Style guide table with the blue primary colour, its tints and the class name for each one",
          },
        ],
      },
      {
        id: "mentoring",
        title: "Mentoring",
        body: [
          "The project is now handled by an intern under my guidance, with my pages as the base for everything after them. He builds the librarian's platform with Claude, and I review his front end and give him feedback. **I make sure that what he builds matches the design system**, follows best practices and covers the edge cases. Where there are no Figma screens, I help him build the new flows. The librarian's side comes first, and the employee portal follows, designed and built directly with Claude.",
        ],
      },
    ],
  },
  {
    id: "prestige-banking-website",
    title: "Prestige Banking Website",
    protected: true,
    brief:
      "The website for Commercial Bank's priority banking customers, designed and built in-house.",
    tags: ["Website", "Banking UI"],
    category: "Website",
    bg: "#111827",
    accent: "#EAB308",
    mockup: "desktop",
    year: "2026",
    client: "Commercial Bank of Ceylon PLC",
    duration: "July to October 2026",
    role: "UI/UX engineer",
    scope: "Website design, motion, front end, accessibility",
    tools: ["Figma", "HTML", "CSS", "JavaScript", "Claude", "Lighthouse"],
    liveUrl: "https://www.combank.lk/prestige",
    thumbImage: "/prestige/thumb.jpg",
    thumbVideo: "/prestige/walkthrough.mp4",
    summary:
      "Prestige is the priority banking service of Commercial Bank of Ceylon PLC. It was called Elite when the project started, and it was linked from the bank's main website. **I designed the new website in Figma and built its front end**, working with the bank's marketing department.",
    sections: [
      {
        id: "challenge",
        title: "Challenge",
        body: [
          "The website had to attract the bank's elite customers, so it needed to feel premium from the first screen. The bank had first consulted external vendors for the redesign. **The marketing department then asked me if we could design and build it in-house**, and I agreed.",
        ],
      },
      {
        id: "guidelines",
        title: "Brand guidelines",
        body: [
          "The vendors had prepared brand guidelines and a sample template, which showed how the copy and the structure could look. I used both as my reference. **The palette is mostly black, grey and navy**, with two accent colours to be used sparingly.",
        ],
        figures: [
          {
            src: "/prestige/palette.jpg",
            size: [1640, 353],
            alt: "Colour palette for web from the brand guidelines: black, two greys, navy, a light grey, and two small accent colours in pale gold and brown",
          },
        ],
      },
      {
        id: "versions",
        title: "Design versions",
        body: [
          "I suggested a few versions, and the marketing department's feedback shaped each one after that. The first used a city skyline and a serif typeface. The photo of the watch came next, then plain capital letters, and the name changed from Elite to Prestige along the way. The fifth added gold details and moved the headline to the left. **The final design isn't one of them.** It came together in the code, and it is the last one here.",
        ],
        visual: "prestige-versions",
      },
      {
        id: "code",
        title: "Final design",
        body: [
          "After the fifth version I stopped drawing in Figma and designed in the code, which I wrote with Claude in plain HTML, CSS and JavaScript. **That is where the diamond replaced the watch**, the cards turned upright and the benefits were grouped into five.",
        ],
        features: [
          {
            title: "Membership tiers",
            text: "Each tier shows its card and who it is for. The card tilts with the pointer and catches the light.",
            src: "/prestige/tiers.jpg",
            alt: "Prestige Tiers section with the Diamond tab open, a black Visa card at an angle and the words Exclusively by Invitation",
          },
          {
            title: "Benefits",
            text: "Five groups in one place, so visitors can compare them without leaving the page.",
            src: "/prestige/benefits.jpg",
            alt: "Lifestyle Privileges tab with a couple walking to a private jet beside a list of travel and concierge benefits",
          },
          {
            title: "Prestige Centre",
            text: "The address, phone numbers and opening hours sit beside a map.",
            src: "/prestige/location.jpg",
            alt: "Prestige Locations section with a photo of the Prestige Centre and a map of Colombo",
          },
          {
            title: "Contact",
            text: "A short form asks for the customer's preferred branch.",
            src: "/prestige/contact.jpg",
            alt: "Contact form over a photo of tall buildings, with fields for name, email, phone, branch and message",
          },
        ],
      },
      {
        id: "responsive",
        title: "Accessibility",
        body: [
          "I wanted the website to feel modern, with smooth scrolling and small movements as each section appears. **Visitors who turn off animations on their device get a still version.** The tabs also work with the arrow keys, and on a phone the sections stack so the buttons stay easy to tap.",
          "I also tested the website with Google Lighthouse and analysed its scores.",
        ],
        figures: [
          {
            src: "/prestige/phones.jpg",
            size: [2160, 1185],
            alt: "Three phones showing the first screen with the diamond, the Diamond tier and the Lifestyle Privileges benefits",
          },
        ],
      },
    ],
  },
  {
    id: "neo-creative",
    title: "Neo Creative",
    brief:
      "An online shop for a printing company, redesigned from a website that only took quotation requests.",
    tags: ["E-commerce", "Website"],
    category: "Website",
    bg: "#26301C",
    accent: "#8DC540",
    mockup: "desktop",
    year: "2025",
    client: "Neo Creative",
    duration: "4 weeks",
    role: "UI/UX designer",
    scope: "Website redesign, e-commerce flows, components, responsive design, developer handover",
    tools: ["Figma"],
    thumbImage: "/neo/thumb.jpg",
    thumbVideo: "/neo/walkthrough.mp4",
    summary:
      "Neo Creative is a printing company in Nugegoda, Sri Lanka. They wanted a complete redesign of their website, with a shop where customers can order prints online. **I designed the new website in Figma**, from the landing page to order tracking, and handed it over to the developers.",
    sections: [
      {
        id: "challenge",
        title: "Challenge",
        body: [
          "The original website introduced the company and listed what it prints, and a short form took quotation requests. **The new one had to sell**, so people could choose a product, add their own design, pay and follow the order.",
        ],
      },
      {
        id: "flow",
        title: "Research",
        body: [
          "The content brief listed the pages and what each one should show. Before designing them, I studied a couple of e-commerce websites to see what each page does and how people move between them. **I planned the new website around that path.**",
        ],
        points: [
          ["Find", "Search, categories, filters and offers."],
          ["Customise", "Options on the product page, or an uploaded design."],
          ["Pay", "Cart, delivery details and payment."],
          ["Follow", "Order status, tracking and reviews."],
        ],
      },
      {
        id: "landing",
        title: "Landing page",
        body: [
          "Neo Creative's graphic designers gave me a sample landing page, to show how modern they wanted the website to look. I took that as the direction and designed a new page with larger photos, a serif headline and two moving strips that list the print finishes. **The new page shows printed products first**, because that is what people come for.",
        ],
        visual: "neo-landing",
      },
      {
        id: "styles",
        title: "Style guide",
        body: [
          "Printed work is already colourful, so **I kept the interface mostly black and white**. Neo's green stays in the logo and marks the current category or order step. Soft blue and pink are for the strips, yellow for ratings and red for errors. I saved each colour as a named variable in Figma, then built the buttons, inputs and menus with all their states.",
        ],
        figures: [
          {
            src: "/neo/styles.jpg",
            size: [1440, 1010],
            alt: "Colour swatches, a serif headline with sans serif text below, the navigation bar, input fields in their focused, filled and error states, and the icon set",
          },
        ],
      },
      {
        id: "shop",
        title: "Shopping flow",
        body: [
          "Every product page needs more choices than a usual shop, because each order is printed for one customer. These screens use sample products and prices.",
        ],
        features: [
          {
            title: "Categories",
            text: "Every product type is in the side menu, with photos of what can be printed.",
            src: "/neo/shop.jpg",
            alt: "Shop page with a side menu of categories and photo cards for books, magazines, annual reports, booklets, brochures and notebooks",
          },
          {
            title: "Print options",
            text: "Technique, colour, finish and size sit beside a preview of the product.",
            src: "/neo/options.jpg",
            alt: "Water bottle product page with a large preview, price, quantity, print technique, colour, finish and size options",
          },
          {
            title: "Design upload",
            text: "The file guidelines are in the same window, so customers see them before they upload.",
            src: "/neo/upload.jpg",
            alt: "Upload Design window with a drop area and guidelines for resolution and file formats",
          },
          {
            title: "Cart",
            text: "Quantities can be changed next to a summary of the full cost.",
            src: "/neo/cart.jpg",
            alt: "Shopping cart with two water bottles and an order summary",
          },
          {
            title: "Quotation",
            text: "Books need more decisions, so paper, colour and cover are chosen from pictures.",
            src: "/neo/quote.jpg",
            alt: "Quotation page for books with picture cards for paper type and interior colour, and a summary beside them",
          },
          {
            title: "Order tracking",
            text: "Each step of the delivery is listed, with the latest one in green.",
            src: "/neo/track.jpg",
            alt: "Order tracking page with delivery details, the package and a timeline of shipping steps",
          },
        ],
      },
      {
        id: "responsive",
        title: "Responsive design",
        body: [
          "I designed the main pages again at phone width. The navigation moves into a menu, the category list gives way to search and filters, and products go from three columns to two. **On the product page, the options stack below the photo** in the same order as on desktop.",
        ],
        figures: [
          {
            src: "/neo/phones.jpg",
            size: [2160, 1185],
            alt: "Three phones showing the home page, the packaging category and a water bottle product page",
          },
        ],
      },
      {
        id: "handover",
        title: "Handover",
        body: [
          "With the screens, I gave the developers a specification for each component, covering spacing, colours and states. **The exact measurements are marked on the component itself.** I also left a note that the photos and text were placeholders to replace before launch.",
        ],
        figures: [
          {
            src: "/neo/specs.jpg",
            size: [1440, 860],
            alt: "Specifications for the navigation bar and buttons with padding marked, and for input fields in their focused and error states",
          },
        ],
      },
    ],
  },
  {
    id: "treasury-forex-portal",
    title: "Treasury Forex Trading Portal",
    protected: true,
    brief:
      "The portal where bank branches request foreign exchange rates and treasury dealers answer them.",
    tags: ["Web App", "Banking", "Data Visualisation"],
    category: "Web App",
    bg: "#0F2344",
    accent: "#285FF3",
    mockup: "desktop",
    year: "2025",
    client: "Commercial Bank of Ceylon PLC",
    duration: "May 2025 to February 2026",
    role: "UI/UX designer and frontend engineer",
    scope: "Portal redesign, design tokens, component specifications, frontend setup, design and code reviews",
    tools: ["Figma", "React", "SCSS"],
    thumbImage: "/fx/thumb.jpg",
    thumbVideo: "/fx/walkthrough.mp4",
    summary:
      "Commercial Bank of Ceylon PLC already had a treasury forex trading portal, or FX portal for short. Branches use it to ask for exchange rates, and treasury dealers use it to answer. **I redesigned the portal and set up its frontend**, then reviewed the build with the developers every sprint.",
    sections: [
      {
        id: "challenge",
        title: "Challenge",
        body: [
          "The bank wanted to revamp the existing portal and add new features. **Each role works with the same rate requests in a different way**, so the new design had to suit all of them.",
        ],
      },
      {
        id: "domain",
        title: "Research",
        body: [
          "Our business analyst had a product requirements document with the updated requirements, screenshots of the old system and wireframes. **We met the clients together** to confirm the new features, discuss how each one should work and learn about the domain. I used those discussions, the document and the wireframes to start designing.",
        ],
      },
      {
        id: "base",
        title: "Foundations",
        body: [
          "Before the screens, I set up the design tokens and typography in Figma, then built the components from them. The portal is full of tables and forms, so most of the interface is white and grey. **Colour is kept for actions, statuses and charts.**",
        ],
        figures: [
          {
            src: "/fx/base.jpg",
            size: [1440, 1040],
            alt: "Colour swatches, Inter text styles, a row of stat cards, buttons, input fields in each state and status badges",
          },
        ],
      },
      {
        id: "roles",
        title: "User roles",
        body: [
          "I designed the portal one user role at a time. The people using it are power users who repeat the same actions all day, so **I added keyboard shortcuts for the fast ones**. They can move through the requests, lock one, then approve or reject it without reaching for the mouse. The shortcuts are listed above the table.",
        ],
        visual: "fx-roles",
      },
      {
        id: "charts",
        title: "Data visualisation",
        body: [
          "The portal also has to show what happened across the day. **Each chart answers one question.** These screens use sample data.",
        ],
        features: [
          {
            title: "Daily activity",
            text: "Totals come first, then how many requests were accepted, rejected or expired.",
            src: "/fx/activity.jpg",
            alt: "Forex activity report with five totals and two pie charts for rate types and trade results",
          },
          {
            title: "Response times",
            text: "A heatmap shows which hours of the week are slow.",
            src: "/fx/responses.jpg",
            alt: "Heatmap of dealer response times by weekday and half hour, with the slowest times around noon",
          },
          {
            title: "Client business",
            text: "Purchases and sales by month, above a plot of volume against margin.",
            src: "/fx/clients.jpg",
            alt: "Line chart of purchases and sales through the year above a scatter plot of client volume and margin",
          },
          {
            title: "Transaction types",
            text: "Each type shows its amount and share when you point at it.",
            src: "/fx/types.jpg",
            alt: "Ring chart of transaction types with a small label showing the amount and percentage for one of them",
          },
        ],
      },
      {
        id: "iterations",
        title: "Iterations",
        body: [
          "Several flows went through many versions, because feedback from dealers, branch users and other stakeholders kept changing. On the client dashboard, the later version has **a scale on every chart**, and the margin chart can switch between buy and sell.",
        ],
        visual: "fx-client",
      },
      {
        id: "specs",
        title: "Component specs",
        body: [
          "I generated specifications for the components, so **developers could look up sizes, spacing, colours and states** without measuring the design.",
        ],
        figures: [
          {
            src: "/fx/specs.jpg",
            size: [1440, 1080],
            alt: "Specification sheets for the stat card and the badge with numbered parts, sizes, shadows and status colours",
          },
        ],
      },
      {
        id: "frontend",
        title: "Front end",
        body: [
          "Once the design settled, I set up the base of the frontend in React and SCSS. I built the base styles, components, page structure, home page and a couple of flows, so **the other developers could follow the same patterns** and continue from there.",
          "I worked out the responsive layouts directly in code, and made sure the first screens followed accessibility standards.",
        ],
      },
      {
        id: "reviews",
        title: "Sprint reviews",
        body: [
          "Each sprint had a review where I compared the frontend with the design, found the mismatches and fixed them. Feedback kept coming during development, so **I kept the Figma file up to date** as the portal changed.",
        ],
      },
    ],
  },
];

/** The work on the home page, in order. "View more" shows what comes after the first four. */
export const HOME_PROJECTS: { id: string; text: string; images: [string, string] }[] = [
  {
    id: "treasury-forex-portal",
    text: "The portal where bank branches ask for exchange rates and treasury dealers answer them. I redesigned it, set up the front end, and reviewed the build with the developers every sprint.",
    images: ["/fx/responses.jpg", "/fx/client-final.jpg"],
  },
  {
    id: "library-management-system",
    text: "A platform where the librarian at Commercial Bank of Ceylon PLC manages books, members and loans. We gathered the requirements from the librarian, and I designed the screens and set up the front end.",
    images: ["/library/cards.jpg", "/library/request.jpg"],
  },
  {
    id: "kapuli",
    text: "Software for companies that run wildlife and adventure tours. I designed all three parts: an app for guides, a platform for tour operators and a marketing website.",
    images: ["/kapuli/app-map.jpg", "/kapuli/site-home.jpg"],
  },
  {
    id: "prestige-banking-website",
    text: "The website for the priority banking service of Commercial Bank of Ceylon PLC. I designed it in Figma and built the front end, working with the bank's marketing department.",
    images: ["/prestige/phones.jpg", "/prestige/tiers.jpg"],
  },
  {
    id: "neo-creative",
    text: "An online shop for a printing company in Nugegoda, Sri Lanka, whose old website only took quotation requests. I designed it from the landing page to order tracking.",
    images: ["/neo/options.jpg", "/neo/phones.jpg"],
  },
];

const byId = (id: string) => ALL_PROJECTS.find((project) => project.id === id)!;

export const PLAYGROUND_PROJECTS = ["upscale-design-system", "hussle", "melon-box"].map(byId);

/** The order on the home page, which the "Next project" links follow too. */
export const ORDERED_PROJECTS = [
  ...HOME_PROJECTS.map(({ id }) => byId(id)),
  ...PLAYGROUND_PROJECTS,
];
