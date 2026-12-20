
export const copyrightYear = 2026;

export const primaryNav = [
  { href: "/mind", label: "Mind" },
  { href: "/wealth", label: "Wealth" },
  { href: "/potential", label: "Potential" },
  { href: "/blueprint", label: "Blueprint" },
  { href: "/journal", label: "Journal" },
] as const;

export const studioNav = [
  { href: "/about", label: "About" },
  { href: "/connect", label: "The Letter" },
  { href: "/privacy", label: "Privacy" },
] as const;

export const footerExplore = [
  { href: "/mind", label: "The Mind" },
  { href: "/wealth", label: "The Wealth" },
  { href: "/potential", label: "The Potential" },
  { href: "/blueprint", label: "The Human Blueprint" },
  { href: "/journal", label: "Journal" },
] as const;

export const socialLinks = [
  { href: "/connect#instagram", label: "Instagram" },
  { href: "/connect#linkedin", label: "LinkedIn" },
  { href: "/connect#x", label: "X" },
] as const;

export const channels = [
  {
    id: "instagram",
    name: "Instagram",
    note: "Our Instagram channel is coming soon.",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    note: "Our LinkedIn channel is coming soon.",
  },
  {
    id: "x",
    name: "X",
    note: "Our X channel is coming soon.",
  },
] as const;

export type PillarSlug = "mind" | "wealth" | "potential";

export type Pillar = {
  slug: PillarSlug;
  index: string;
  name: string;
  domain: string;
  href: string;
  homeLead: string;
  dek: string;
  paragraphs: string[];
  themes: { title: string; body: string }[];
  note: string;
  essaySlug: string;
};

export const pillars: Pillar[] = [
  
{
  slug: "mind",
  index: "01",
  name: "The Mind",
  domain: "Psychology and human behavior",
  href: "/mind",
  homeLead:
    "Why does your mind sometimes work against you? Explore the hidden patterns behind your thoughts, emotions, decisions and behavior.",
  dek:
    "Discover how your brain shapes the way you think, feel and act — and how understanding psychology can help you make more conscious choices.",
  paragraphs: [
    "You experience the world through your mind. It influences what you notice, how you interpret situations, what you remember and how you respond. Yet much of what shapes your everyday behavior happens automatically, outside your conscious awareness.",
    "The Mind explores the science behind these processes. From dopamine and the reward system to overthinking, cognitive biases, emotional reactions and habit formation, we examine why people behave the way they do — and what research can teach us about ourselves.",
    "Understanding your mind does not mean controlling every thought or eliminating every uncomfortable emotion. It means learning to recognize patterns, question assumptions and create space between what you experience and how you respond. The more you understand these processes, the more consciously you can participate in shaping your own behavior."
  ],
  themes: [
    {
      title: "The Brain",
      body:
        "Explore neuroscience, dopamine, memory, attention and the biological processes that influence how you think, learn and experience the world."
    },
    {
      title: "Emotions",
      body:
        "Understand stress, emotional triggers, emotional intelligence and why feelings can influence decisions before logic has a chance to catch up."
    },
    {
      title: "Behavior",
      body:
        "Discover the psychology of habits, procrastination, avoidance, motivation and the unconscious patterns behind everyday actions."
    },
    {
      title: "Thinking",
      body:
        "Explore overthinking, cognitive biases, beliefs and mental shortcuts — and learn how they influence the way you interpret reality."
    }
  ],
  note:
    "The Mind provides educational information about psychology and human behavior. It is not therapy, diagnosis or medical care.",
  essaySlug: "insight-and-change",
},

  
{
  slug: "wealth",
  index: "02",
  name: "The Wealth",
  domain: "Money, wealth and success",
  href: "/wealth",
  homeLead:
    "Why do some people build financial freedom while others struggle to move forward? Explore the psychology, decisions and principles behind money and wealth.",
  dek:
    "Understand how money influences behavior, how wealth is built and how financial knowledge can help you make more intentional decisions.",
  paragraphs: [
    "Money is rarely just about numbers. It is connected to security, freedom, identity, status and the choices we make about our future. Two people with similar incomes can develop very different financial lives because of their habits, beliefs and decisions.",
    "The Wealth explores the relationship between psychology and money alongside financial literacy, entrepreneurship and long-term wealth creation. We examine how people think about money, why financial habits are difficult to change, how businesses create value and what principles can support sustainable financial progress.",
    "Building wealth is not about chasing quick wins or following someone else's definition of success. It requires knowledge, patience, informed decisions and an understanding of your own financial behavior. The goal is to help you think more clearly about money and make choices that align with the future you want to build."
  ],
  themes: [
    {
      title: "Money Psychology",
      body:
        "Understand how emotions, beliefs, upbringing and social pressure influence spending, saving and financial decision-making."
    },
    {
      title: "Building Wealth",
      body:
        "Explore financial literacy, compound growth, saving, risk and the long-term principles behind building financial stability."
    },
    {
      title: "Business",
      body:
        "Discover entrepreneurship, business models, value creation and the strategic thinking involved in building something of your own."
    },
    {
      title: "Success",
      body:
        "Explore ambition, financial independence, opportunity and the different ways people define and pursue success."
    }
  ],
  note:
    "The Wealth provides general educational information. It is not personalized financial, tax or investment advice.",
  essaySlug: "money-as-a-mirror",
},

 
{
  slug: "potential",
  index: "03",
  name: "The Potential",
  domain: "Personal development and human potential",
  href: "/potential",
  homeLead:
    "What could you become if your habits, beliefs and decisions started working in your favor? Explore the psychology of growth and meaningful change.",
  dek:
    "Turn self-awareness into meaningful progress through the science of habits, discipline, confidence, focus and personal development.",
  paragraphs: [
    "Human potential is not a fixed destination or a measure of how productive you can become. It is the possibility of developing your abilities, changing your behavior and creating a life that reflects what genuinely matters to you.",
    "The Potential explores the psychology and science of personal growth. We look at discipline, motivation, confidence, focus, resilience, learning and the processes that make lasting behavior change possible. We also examine why change can feel uncomfortable and why knowing what to do is not always enough to make us do it.",
    "Growth is rarely a straight line. It happens through experimentation, reflection, small decisions and repeated action. Rather than chasing perfection or waiting for motivation, the goal is to understand what helps you move forward and build a way of living that supports the person you want to become."
  ],
  themes: [
    {
      title: "Discipline",
      body:
        "Understand consistency, self-control and the systems that help you follow through even when motivation is low."
    },
    {
      title: "Confidence",
      body:
        "Explore self-belief, identity, self-talk and how experiences shape the way you see your own abilities."
    },
    {
      title: "Focus",
      body:
        "Learn about attention, deep work, distractions and the habits that help you direct your energy toward what matters."
    },
    {
      title: "Growth",
      body:
        "Discover behavior change, learning, resilience and practical ways to turn your intentions into lasting progress."
    }
  ],
  note:
    "The Potential offers educational content and practical self-development ideas. Individual experiences and outcomes vary.",
  essaySlug: "potential-is-a-practice",
},

];

export function getPillar(slug: PillarSlug) {
  const pillar = pillars.find((item) => item.slug === slug);
  if (!pillar) {
    throw new Error(`Unknown pillar: ${slug}`);
  }
  return pillar;
}


export const blueprintModules = [
  {
    index: "01",
    title: "The Mirror",
    body:
      "Discover who you are beneath expectations and external influences. Explore your identity, core values, strengths, weaknesses and the beliefs shaping the way you see yourself.",
  },
  {
    index: "02",
    title: "The Patterns",
    body:
      "Understand why you think, feel and behave the way you do. Identify emotional triggers, recurring habits, automatic reactions and the patterns that either support or limit your growth.",
  },
  {
    index: "03",
    title: "The Ledger",
    body:
      "Examine your relationship with money, success and ambition. Explore your financial mindset, spending habits, beliefs about wealth and the behaviors that influence your financial future.",
  },
  {
    index: "04",
    title: "The Horizon",
    body:
      "Build a clearer picture of the life you want to create. Define your priorities, challenge limiting assumptions and turn your ambitions into meaningful, realistic goals.",
  },
  {
    index: "05",
    title: "The Practice",
    body:
      "Turn self-understanding into consistent action. Build a personal system of habits, routines, decisions and reflection that helps you make progress over time.",
  },


] as const;

export type Essay = {
  slug: string;
  title: string;
  dek: string;
  pillar: string;
  pillarHref: string;
  paragraphs: string[];
};


export const essays: Essay[] = [
  {
    slug: "insight-and-change",
    title: "Why Understanding Yourself Is the First Step to Change",
    dek:
      "Your behavior is not random. Discover how emotions, habits and unconscious patterns shape your decisions — and how awareness can help you change them.",
    pillar: "The Mind",
    pillarHref: "/mind",
    paragraphs: [
      "You tell yourself you will react differently next time. You will stop overthinking, become more confident or finally follow through on the things you say you want to do. Yet when a familiar situation appears, you find yourself responding in exactly the same way. Why?",
      "The answer may be more complicated than a lack of discipline. Human behavior is shaped by a combination of learned experiences, emotional responses, habits and environmental influences. Many of our reactions happen automatically, before we have taken the time to consciously examine them.",
      "Consider a simple example. You receive a message from someone and notice that they have not replied for several hours. You begin imagining possible explanations, checking your phone repeatedly and feeling increasingly uncomfortable. The situation itself is relatively small, but the meaning you attach to it can create a much stronger emotional response.",
      "This is where self-awareness becomes useful. Instead of immediately accepting your first interpretation, you can learn to notice the difference between what happened, what you thought it meant and how you responded. That small pause creates an opportunity to choose a different reaction.",
      "Psychology offers several ways to understand these patterns. Habits can become automatic through repetition. Emotional learning can make certain situations feel threatening even when there is no immediate danger. Cognitive biases can influence how we interpret information, often without realizing it.",
      "However, understanding a pattern does not automatically make it disappear. Insight is a starting point, not the entire process of change. New responses need to be practiced repeatedly, especially in the situations where the old response usually appears.",
      "Try this reflection: think of one behavior you would like to understand better. What tends to happen just before it? What emotion do you experience? What do you tell yourself in that moment? And what does the behavior give you, even temporarily?",
      "The goal is not to judge yourself for having patterns. It is to understand what maintains them. When you become more aware of the process behind your behavior, you gain more opportunities to influence what happens next.",
    ],
  },
  {
    slug: "money-as-a-mirror",
    title: "The Psychology of Money: Why We Make the Financial Decisions We Do",
    dek:
      "Money is not just mathematics. Explore how emotions, upbringing, social comparison and mental shortcuts influence the way we earn, spend and save.",
    pillar: "The Wealth",
    pillarHref: "/wealth",
    paragraphs: [
      "Imagine two people earning exactly the same amount of money. One feels financially secure, while the other constantly worries about running out. Their income is identical, but their experiences of money are completely different.",
      "This illustrates an important idea: financial behavior is influenced by more than the numbers in a bank account. Our decisions are also shaped by emotions, personal experiences, beliefs and the environment around us.",
      "Many of our beliefs about money begin developing long before we manage our own finances. The way money was discussed at home, whether spending was associated with guilt and how financial uncertainty was experienced can all influence our later relationship with it.",
      "Emotions can also play a powerful role in everyday decisions. Shopping may provide temporary comfort after a difficult day. Saving may create a sense of control. Avoiding financial information may reduce anxiety in the moment, even if it creates bigger problems later.",
      "Another important influence is social comparison. We often evaluate our own financial situation by looking at what other people appear to have. Social media can make this especially powerful because we see carefully selected images of lifestyles, purchases and achievements without knowing the financial reality behind them.",
      "There are also psychological shortcuts involved in money decisions. For example, loss aversion describes our tendency to experience potential losses more strongly than equivalent gains. This can influence whether we take financial risks, make investments or even change an established spending habit.",
      "Understanding these influences does not mean every financial decision is emotional or irrational. Income, living costs, opportunities and financial knowledge matter enormously. Psychology simply adds another layer to understanding why people make the choices they do.",
      "A useful exercise is to observe your financial decisions for one week. Before making a non-essential purchase, ask yourself: Do I actually need this? What am I feeling right now? Am I responding to a personal priority or an outside expectation?",
      "Building a healthier relationship with money begins with understanding your own behavior. From there, practical financial skills, realistic goals and consistent decisions can help turn that awareness into long-term financial stability.",
    ],
  },
  {
    slug: "potential-is-a-practice",
    title: "The Science of Self-Discipline: How to Become More Consistent",
    dek:
      "Why is it so difficult to stay consistent? Explore the psychology of habits, motivation and environment — and build a system that makes progress easier.",
    pillar: "The Potential",
    pillarHref: "/potential",
    paragraphs: [
      "You feel motivated. You create a plan, set ambitious goals and imagine the person you will become. For a few days, everything feels possible. Then everyday life returns, motivation decreases and the plan becomes harder to follow.",
      "This experience is common because motivation is not a constant resource. It changes with sleep, stress, emotions, circumstances and the difficulty of the task. A strategy that depends entirely on feeling motivated will therefore be difficult to maintain.",
      "Self-discipline is often described as the ability to force yourself to do something. But a more useful way to approach it is to look at the systems that influence your behavior. Your environment, routines and expectations can either make an action easier or create unnecessary obstacles.",
      "One important concept is the habit loop. A repeated behavior can become associated with a particular cue or situation. For example, sitting down on the sofa may automatically lead you to open a social media app. Over time, the behavior can require less conscious decision-making.",
      "You can use this knowledge to build habits intentionally. Connect a new behavior to an existing routine. Instead of vaguely deciding to read more, decide that you will read two pages after brushing your teeth. The specific cue makes the action easier to remember.",
      "Another useful principle is reducing friction. If you want to exercise in the morning, prepare your clothes the night before. If you want to spend less time on your phone, make distracting apps less accessible. You do not need to rely on willpower for every decision when your environment supports the behavior you want.",
      "It is also important to make your goals realistic. A plan that requires perfect performance every day is fragile. A plan that includes a smaller version for difficult days is more adaptable. Ten minutes of focused work can be more valuable than repeatedly waiting for the perfect conditions to complete two hours.",
      "Progress also requires patience. Repeating a behavior helps make it more familiar, but the time needed to establish a habit varies depending on the person, the behavior and the circumstances. Missing one day does not mean you have failed. Returning to the behavior matters more than maintaining an unrealistic record of perfection.",
      "Choose one behavior you want to make more consistent. Define the smallest version of it, decide when you will do it and remove one obstacle that could prevent you from starting. Then focus on repeating the process rather than judging every individual result.",
      "Potential is not something you unlock through motivation alone. It develops through the decisions, environments and practices you build over time.",
    ],
  },
];


export function getEssay(slug: string) {
  return essays.find((essay) => essay.slug === slug);
}

export function readingMinutes(paragraphs: string[]) {
  const words = paragraphs.join(" ").trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}
