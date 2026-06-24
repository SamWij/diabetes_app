import type { Article } from "../types";

export const articles: Article[] = [
  {
    id: "night-sweats-or-low",
    title: "Is it a hot flash or a low? How to tell the difference at 3am",
    sourceType: "editorial",
    tags: ["symptom-overlap", "blood-sugar"],
    stage: "general",
    summary:
      "Night sweats and a glucose crash can feel almost identical when you're half-asleep. Here's a quick way to tell them apart before you reach for the juice box.",
    body: `If you've managed type 2 diabetes for a while, you already know the feeling of a low: shaky, sweaty, a bit foggy, maybe your heart's going fast. The frustrating part of perimenopause is that a hot flash can produce almost the same sensations, minus the actual drop in blood sugar.

A few things that help separate the two:

- A hot flash usually passes in 1-5 minutes even if you do nothing. A low doesn't resolve on its own and tends to get worse.
- If you can, check your glucose. It sounds obvious, but at 3am it's easy to skip. If your meter or CGM is within reach, use it before treating either way.
- Hot flashes are often followed by feeling cold and damp from sweat, without the lingering shakiness a low usually leaves behind.

If you're not sure, treat it as a low first. Sugar low is more urgent than being too cautious with a hot flash.`,
    isDoctorCalloutRelevant: true,
    readMinutes: 4,
  },
  {
    id: "why-my-numbers-changed",
    title: "My A1C had been steady for six years. Then it wasn't.",
    sourceType: "community-story",
    tags: ["blood-sugar", "hormones"],
    stage: "early-perimenopause",
    summary:
      "Denise, 49, on the year her usually-predictable numbers started swinging for no obvious reason — and what her endocrinologist finally told her.",
    body: `I'd had my diabetes pretty dialed in since 2018. Same breakfast, same walk, same metformin dose, numbers barely moved. Then last spring everything went sideways for about four months. I assumed I was doing something wrong.

Turned out my estrogen was dropping and that was changing how my body used insulin. My endocrinologist said this is common enough that she has a specific conversation she gives perimenopausal patients, but nobody had mentioned it to me before it started happening.

What helped: writing down my cycle changes (even though they were already getting irregular) next to my glucose log, so I had something concrete to bring to my appointment instead of just saying "things feel off."`,
    isDoctorCalloutRelevant: false,
    author: "Denise R.",
    readMinutes: 3,
  },
  {
    id: "two-doctors-one-body",
    title: "Bringing your endocrinologist and gynecologist into the same conversation",
    sourceType: "editorial",
    tags: ["doctor-conversations"],
    stage: "general",
    summary:
      "Neither specialist is wrong, they're just looking at different parts of the picture. A short list of questions that helps both of them help you.",
    body: `It's common to get advice from your endocrinologist that doesn't quite account for perimenopause, and advice from your gynecologist that doesn't quite account for diabetes. Neither is being careless, it's just not the part of the body they're focused on day to day.

A few questions worth asking each of them directly:

To your endocrinologist: "Could perimenopause be contributing to these glucose changes, and would you adjust my plan differently because of it?"

To your gynecologist: "Does my diabetes change how you'd approach managing my perimenopause symptoms, including any hormone therapy options?"

Bringing a simple written timeline of symptoms and glucose trends to both appointments means you're not relying on memory, and it gives each doctor something concrete to react to.`,
    isDoctorCalloutRelevant: false,
    readMinutes: 4,
  },
  {
    id: "symptom-side-by-side",
    title: "Perimenopause symptom or blood sugar event? A side-by-side",
    sourceType: "editorial",
    tags: ["symptom-overlap", "blood-sugar"],
    stage: "general",
    summary:
      "Fatigue, mood swings, brain fog, racing heart — they can mean two very different things. A plain-language comparison to keep handy.",
    body: `Fatigue: A perimenopause-related fatigue tends to build gradually over the day. A low-related fatigue tends to come on quickly and is often paired with shakiness or sweating.

Mood swings: Hormonal mood shifts are usually slower-moving, over hours or days. Glucose-related irritability tends to show up fast and lift quickly once you've treated a low.

Brain fog: Both can cause this, which is exactly why it's the hardest one to use on its own. If brain fog is sudden and paired with anything else on this list, check your glucose.

Racing heart: Can be a hot flash, anxiety, or a low. If it's accompanied by sweating and shakiness, treat it as a possible low until you've checked.

None of this replaces checking your numbers when you can. Patterns help you guess faster, but a meter or CGM reading is still the most reliable answer.`,
    isDoctorCalloutRelevant: true,
    readMinutes: 5,
  },
  {
    id: "sleep-and-glucose",
    title: "I stopped fighting my 4am wake-ups and started tracking them instead",
    sourceType: "community-story",
    tags: ["hormones", "blood-sugar"],
    stage: "late-perimenopause",
    summary:
      "Priya, 53, found that her broken sleep and her overnight glucose patterns were more connected than she expected.",
    body: `For about a year I was waking up at 4am almost every night, and separately, my overnight glucose readings were creeping up. I treated them as two unrelated annoyances until my diabetes educator asked if they were happening on the same nights.

They were, almost every time. Poor sleep was affecting my fasting numbers the next day, which is apparently well documented, but nobody had connected the dots for me specifically.

I'm not going to pretend I fixed the sleep. But knowing the two were linked stopped me from chasing my fasting numbers with diet changes that weren't the actual problem.`,
    isDoctorCalloutRelevant: false,
    author: "Priya M.",
    readMinutes: 3,
  },
  {
    id: "early-stage-checklist",
    title: "Just noticing the first signs of perimenopause? Start here.",
    sourceType: "editorial",
    tags: ["hormones"],
    stage: "early-perimenopause",
    summary:
      "Irregular cycles, occasional hot flashes, new sleep issues — a short orientation for what tends to show up first, and what to log.",
    body: `Early perimenopause often shows up subtly: cycles that used to be predictable start shifting by a few days, sleep gets lighter, maybe the occasional hot flash. None of this requires panic, but it's a good time to start a simple log.

Worth jotting down for a few months: cycle start dates, any new hot flashes or night sweats, and how your glucose trends compare to your usual baseline. You don't need a perfect system, a notes app is fine. The goal is just to have something other than memory when you talk to your doctor.`,
    isDoctorCalloutRelevant: false,
    readMinutes: 3,
  },
];
