
export const copyrightYear = 2026;

export const primaryNav = [
  { href: "/mind", label: "Mind" },
  { href: "/wealth", label: "Wealth" },
  { href: "/potential", label: "Potential" },
  { href: "/blueprint", label: "Blueprint" },
  { href: "/journey", label: "Journey" },
  { href: "/journal", label: "Journal" },
  { href: "/progress", label: "Progress" },
  { href: "/premium", label: "Premium" },
  { href: "/space", label: "My Space" },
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


export type JourneyDay = {
  day: number;
  week: number;
  title: string;
  focus: string;
  lesson: string[];
  practice: string;
  reflection: string;
};

export const journeyDays: JourneyDay[] = [
  {
    day: 1,
    week: 1,
    title: "The Person You Believe You Are",
    focus: "Understanding your identity and self-image",
    lesson: [
      "You carry an idea of who you are. It influences what you believe you can achieve, how you respond to challenges and the choices you make. But your self-image is not necessarily an objective description of who you are. It is a picture shaped by experiences, relationships, expectations and the interpretations you have made about yourself.",
      "Psychologists distinguish between different aspects of the self, including self-concept (the beliefs you hold about yourself) and self-esteem (how you evaluate your own worth). These ideas can influence each other, but they are not the same. You might believe you are not particularly confident in social situations while still recognizing your own value.",
      "One important question is whether your identity is helping you grow or keeping you attached to an old version of yourself. Statements such as 'I am lazy', 'I am bad with money' or 'I never finish anything' can turn individual experiences into permanent labels. Once a label becomes part of your identity, you may start interpreting new experiences through it.",
      "Self-awareness begins when you become curious about these beliefs instead of automatically accepting them. You are allowed to recognize your current habits without deciding that they define your entire identity. Who you are today is not the limit of who you can become."
    ],
    practice: "Write down five statements that describe how you currently see yourself. Next to each one, ask: Is this a fact, an interpretation or a label? Choose one statement that may be limiting you and rewrite it in a more flexible and realistic way.",
    reflection: "Who do you believe you are today, and which parts of that identity do you genuinely want to keep, change or explore?"
  },
  {
    day: 2,
    week: 1,
    title: "The Stories You Tell Yourself",
    focus: "Recognizing beliefs and internal narratives",
    lesson: [
      "Your mind constantly interprets what happens around you. It does not simply record events; it creates meaning from them. Two people can experience the same situation and reach completely different conclusions because they interpret it through different expectations, memories and beliefs.",
      "For example, making a mistake at work could lead to the thought 'I am incapable'. Another person might think 'I have something to learn'. The event is the same, but the interpretation can influence emotions, confidence and what happens next.",
      "In cognitive psychology, automatic thoughts are thoughts that appear quickly and often without deliberate effort. They can feel like facts even when they are assumptions. This is one reason why recognizing the difference between an event and your interpretation of it can be so valuable.",
      "You do not need to replace every negative thought with a positive one. A more useful approach is to develop balanced thinking. Ask what evidence supports your interpretation, what evidence might challenge it and whether there is another reasonable explanation."
    ],
    practice: "Think of one recent situation that caused frustration, insecurity or disappointment. Write down what happened, the first thought you had, the emotion that followed and one alternative interpretation that is also realistic.",
    reflection: "What story do you repeatedly tell yourself about your abilities, relationships or future? How might your choices change if you questioned that story?"
  },
  {
    day: 3,
    week: 1,
    title: "Your Core Values",
    focus: "Discovering what genuinely matters to you",
    lesson: [
      "Values are the principles and qualities that give direction to your choices. They can include freedom, security, curiosity, honesty, creativity, connection, achievement or personal growth. Values are not the same as goals: a goal is something you may achieve, while a value can continue guiding your decisions throughout your life.",
      "It is easy to adopt priorities from the people and environments around you. You may pursue a certain career, lifestyle or version of success because it is admired by others. Over time, you might discover that reaching those goals does not necessarily create the sense of meaning you expected.",
      "Psychological approaches to values-based living emphasize the importance of choosing actions that reflect what matters to you, even when those actions are uncomfortable. This does not mean you will always feel motivated or certain. It means your decisions have a direction beyond temporary emotions.",
      "Understanding your values can help you make decisions with greater clarity. When two opportunities compete for your time, asking which one better reflects your priorities can be more useful than asking which one looks most impressive."
    ],
    practice: "Choose your five most important values from this list or add your own: freedom, security, family, connection, learning, creativity, health, honesty, adventure, achievement, kindness, independence and growth. Then write one small action that would express each value in your everyday life.",
    reflection: "Are your current daily choices aligned with what matters most to you, or are you living according to expectations you have not questioned?"
  },
  {
    day: 4,
    week: 1,
    title: "Understanding Your Emotions",
    focus: "Learning to recognize emotional responses",
    lesson: [
      "Emotions are not random interruptions to rational thinking. They are part of the way your mind and body respond to experiences. They can provide information about your needs, expectations, boundaries and interpretation of a situation.",
      "An emotion can involve several connected processes: a situation is interpreted, the body responds, attention shifts and an urge to act may appear. For example, frustration may create an urge to withdraw or argue. Anxiety may lead you to avoid something uncertain. The urge is real, but it does not have to determine your next action.",
      "Emotional awareness means identifying what you are experiencing without immediately judging it or reacting automatically. It can help to distinguish between the emotion itself and the behavior that follows it. Feeling angry does not require you to act aggressively, just as feeling afraid does not always mean you should avoid a challenge.",
      "The goal is not to eliminate uncomfortable emotions. It is to become more capable of noticing them, understanding their possible causes and choosing a response that supports your longer-term wellbeing."
    ],
    practice: "Pause three times today and identify your current emotion. Give it a name, notice where you feel it in your body and ask what may have triggered it. Before acting on a strong emotion, take a moment to consider what response would be most helpful.",
    reflection: "Which emotions are easiest for you to recognize? Which ones do you tend to avoid, suppress or react to immediately?"
  },
  {
    day: 5,
    week: 1,
    title: "Your Strengths and Blind Spots",
    focus: "Developing a balanced understanding of yourself",
    lesson: [
      "Self-awareness is not only about identifying what you want to improve. It also involves recognizing the abilities, qualities and resources that already support you. Your strengths might include curiosity, persistence, empathy, creativity, adaptability or the ability to solve problems.",
      "At the same time, everyone has blind spots: aspects of their behavior or thinking that are difficult to recognize from their own perspective. For example, being highly independent can sometimes make it difficult to ask for help. Being ambitious can sometimes lead to unrealistic expectations.",
      "A strength is not automatically helpful in every situation. Its impact depends on how and when you use it. Understanding both the value and the possible limitations of your qualities creates a more realistic picture of yourself.",
      "Feedback from other people can sometimes reveal things you do not notice. However, feedback is information to consider, not a definition you must accept. Your own observations and the context of the situation matter too."
    ],
    practice: "Write down three strengths you recognize in yourself. For each one, describe a real situation where it helped you. Then identify two areas where the same quality could become unhelpful if taken too far.",
    reflection: "Which of your strengths do you underestimate? What is one blind spot you are ready to become more aware of?"
  },
  {
    day: 6,
    week: 1,
    title: "The Influence of Your Past",
    focus: "Understanding experiences without being defined by them",
    lesson: [
      "Your past experiences can influence the way you understand yourself and respond to the world. Relationships, family environments, successes, disappointments and repeated experiences may shape expectations about what is safe, possible or acceptable.",
      "For example, someone who has experienced repeated criticism may become especially sensitive to feedback. Someone who has had to manage everything independently may find it difficult to rely on others. These responses can make sense in the context in which they developed, even if they are no longer helpful in every situation.",
      "Understanding where a pattern may have started can create perspective. However, identifying a possible origin does not mean you must revisit every painful experience or assume that every current difficulty comes from your past. Self-reflection should happen at a pace that feels manageable.",
      "Your history is part of your story, but it does not have to determine every future decision. You can acknowledge what shaped you while gradually practising new ways of responding to the present."
    ],
    practice: "Choose one current belief or behavior you would like to understand. Reflect on whether any past experiences may have influenced it. Write about what that response may have helped you with at the time and whether it still serves you today. Skip any topic that feels overwhelming.",
    reflection: "What is something you learned about yourself through past experiences that you would like to approach differently in the future?"
  },
  {
    day: 7,
    week: 1,
    title: "Your First Personal Reflection",
    focus: "Connecting what you have learned",
    lesson: [
      "Over the past seven days, you have explored your self-image, internal narratives, values, emotions, strengths and past experiences. Each of these areas offers a different perspective on how you understand yourself.",
      "Self-awareness is not a final answer to the question of who you are. It is an ongoing process of observation and reflection. Your beliefs may change, your priorities may develop and new experiences may reveal qualities you had not recognized before.",
      "The most valuable insights are often the ones you can connect to everyday decisions. Recognizing a limiting belief matters more when you begin questioning it. Identifying a value becomes meaningful when you use it to guide a choice. Understanding an emotional pattern becomes useful when you practise responding differently.",
      "You do not need to transform your entire life in one week. The purpose of this first stage is to build a clearer starting point. The next stage will explore the repeated patterns that influence your behavior and the ways you can begin changing them."
    ],
    practice: "Review your notes from Days 1–6. Identify your three most important discoveries. Choose one small behavior or decision you want to approach more consciously during the coming week.",
    reflection: "What have you discovered about yourself this week that you did not fully recognize before? What is one thing you want to do differently because of it?"
  },
  {
    day: 8,
    week: 2,
    title: "The Patterns You Repeat",
    focus: "Recognizing repeated behaviors and reactions",
    lesson: [
      "Much of everyday behavior happens through patterns. You may respond to similar situations in similar ways without consciously deciding to do so. These patterns can influence your relationships, work, finances and personal goals.",
      "A pattern is not necessarily a bad habit. It can be a useful response that has become automatic. For example, planning ahead may help you feel prepared, while constantly seeking reassurance may temporarily reduce uncertainty but create dependence on external validation.",
      "Behavioral patterns often become easier to recognize when you look at repeated situations rather than isolated events. Ask yourself what tends to happen before a behavior, what you do next and what immediate result follows.",
      "Awareness creates an opportunity to make a different choice. You do not need to change every pattern at once. Start by identifying one repeated response and becoming curious about what maintains it."
    ],
    practice: "Think of three situations that have happened repeatedly in your life. For each one, write what usually happens, how you respond and what the immediate outcome is. Look for similarities between your responses.",
    reflection: "Which behavior or reaction seems to repeat in your life, even when you wish the outcome were different?"
  },
  {
    day: 9,
    week: 2,
    title: "Your Triggers and Reactions",
    focus: "Understanding what influences your automatic responses",
    lesson: [
      "A trigger is an event, situation, thought or interaction that activates an emotional or behavioral response. Triggers are personal. Something that feels insignificant to one person may feel important to another because of their experiences, expectations or current circumstances.",
      "For example, receiving a short message might lead someone to assume that another person is upset with them. The message itself is an event, while the assumption is an interpretation that may influence the emotional reaction.",
      "Learning to recognize triggers can help you create space between what happens and what you do next. This space may be brief, but even a short pause can make a difference.",
      "You cannot control every situation or every emotion that arises. You can, however, practise noticing your response and considering whether your next action supports what you actually need."
    ],
    practice: "Recall one recent moment when you reacted more strongly than you expected. Write down what happened, what you thought it meant, what you felt and how you responded. Then consider one alternative response you could try next time.",
    reflection: "What kinds of situations tend to trigger your strongest reactions, and what might those reactions be telling you?"
  },
  {
    day: 10,
    week: 2,
    title: "The Comfort Zone",
    focus: "Understanding why familiar situations can feel safer",
    lesson: [
      "People often prefer familiar situations because they are more predictable. Even when a situation is not ideal, knowing what to expect can feel easier than facing uncertainty.",
      "This is one reason why change can be uncomfortable. Starting a new habit, setting a boundary, applying for an opportunity or having an honest conversation can create uncertainty about the outcome.",
      "The comfort zone is not always negative. Rest, stability and familiar routines can support wellbeing. The difficulty begins when avoiding discomfort repeatedly prevents you from doing things that matter to you.",
      "Growth does not require constant pressure or extreme challenges. It can begin with manageable actions that help you build confidence through experience."
    ],
    practice: "Identify one thing you have been postponing because it feels uncomfortable or unfamiliar. Break it into a small first step that you could realistically take within the next 24 hours.",
    reflection: "Where might your need for comfort or certainty be keeping you from something you genuinely want?"
  },
  {
    day: 11,
    week: 2,
    title: "Procrastination and Avoidance",
    focus: "Understanding what may be behind putting things off",
    lesson: [
      "Procrastination is the act of delaying an intended task even when you expect the delay to make things more difficult. It is often described as a time-management problem, but emotions can also play an important role.",
      "A task may create feelings of uncertainty, boredom, pressure or fear of failure. Delaying it can provide immediate relief. However, that relief is temporary, and the task may become more stressful as time passes.",
      "Understanding what you are avoiding is often more useful than criticizing yourself for procrastinating. You might need clearer instructions, a smaller task, more rest or a different way of approaching the challenge.",
      "Starting does not require feeling completely ready. A small beginning can reduce the psychological barrier and help you discover what the task actually requires."
    ],
    practice: "Choose one task you have been postponing. Write down what makes it difficult to start. Divide it into three smaller actions and commit to working on only the first action for ten minutes.",
    reflection: "When you procrastinate, what feeling or situation are you most often trying to avoid?"
  },
  {
    day: 12,
    week: 2,
    title: "Your Environment Shapes Your Behavior",
    focus: "Recognizing the influence of your surroundings",
    lesson: [
      "Your behavior is influenced not only by motivation and personality but also by your environment. The people around you, the spaces you spend time in and the options available to you can make certain behaviors easier or more difficult.",
      "For example, keeping your phone beside you while studying makes distraction more accessible. Preparing your workspace in advance can make it easier to begin. These small environmental differences can influence what you do repeatedly.",
      "This idea is closely connected to behavioral design: instead of relying entirely on willpower, you can arrange your surroundings to support the actions you want to take.",
      "You do not need to control every part of your environment. Start with one practical adjustment that reduces friction for a positive behavior or increases friction for a behavior you want to reduce."
    ],
    practice: "Choose one habit you want to make easier and one habit you want to reduce. Identify one change to your physical or digital environment that could support each goal. Try making those changes today.",
    reflection: "Which parts of your current environment encourage the person you want to become, and which parts make your goals harder?"
  },
  {
    day: 13,
    week: 2,
    title: "Breaking the Cycle",
    focus: "Creating new responses to familiar situations",
    lesson: [
      "Changing a repeated behavior usually involves more than deciding to stop. A pattern may be maintained by a trigger, an automatic response and a result that provides some form of immediate reward or relief.",
      "For example, feeling stressed may lead you to scroll through social media. The scrolling provides temporary distraction, making the response more likely to happen again when stress returns.",
      "One way to experiment with change is to identify the moment when the pattern begins and introduce a different response. You might take a short walk, write down what is bothering you or contact someone you trust instead.",
      "Progress is rarely perfectly linear. Returning to an old behavior does not erase what you have learned. It gives you another opportunity to understand what happened and adjust your approach."
    ],
    practice: "Choose one pattern you identified earlier this week. Write down its trigger, your usual response and its immediate result. Then design one alternative response that you can realistically practise the next time the trigger appears.",
    reflection: "What new response would help you move closer to the outcome you actually want?"
  },
  {
    day: 14,
    week: 2,
    title: "Your Pattern Breakthrough",
    focus: "Turning awareness into a practical change",
    lesson: [
      "During this week, you have explored repeated behaviors, emotional triggers, avoidance, comfort and environmental influences. Together, these ideas help explain why certain patterns can continue even when you consciously want something different.",
      "Recognizing a pattern is an important first step, but understanding it is not the same as changing it. Change becomes more practical when you identify a specific situation and decide what you want to do differently next time.",
      "You do not need to rebuild your entire routine in one day. Small experiments can help you discover which responses work in your real life. Observe the results and adjust your approach rather than expecting immediate perfection.",
      "The next stage will move from understanding your patterns toward discovering your direction. You will begin connecting what you have learned about yourself with the future you want to build."
    ],
    practice: "Review your notes from Days 8–13. Identify your two most important discoveries about your patterns. Choose one pattern to work on for the next seven days and write down a specific action you will practise when it appears.",
    reflection: "What pattern are you now more aware of, and what is one concrete change you are ready to practise?"
  },
    {
    day: 15,
    week: 3,
    title: "What Does Success Mean to You?",
    focus: "Defining success through your own values",
    lesson: [
      "Success is often presented as a collection of visible achievements: money, status, career progression, recognition or an impressive lifestyle. These things can be meaningful, but they do not automatically create a life that feels fulfilling.",
      "Your definition of success is shaped by your values, experiences and environment. If you never examine it, you may spend years pursuing goals that reflect other people's expectations more than your own priorities.",
      "A meaningful definition of success can include financial independence, meaningful relationships, personal freedom, health, creativity, contribution or the ability to make decisions that reflect what matters to you.",
      "You do not need to reject conventional achievements. Instead, consider what you want those achievements to make possible and whether the path towards them supports the life you actually want."
    ],
    practice: "Write down your current definition of success. Then imagine an ordinary day in a successful life five years from now. Describe where you are, how you spend your time, what you do and what makes that day meaningful.",
    reflection: "If nobody could judge or compare your choices, what would success look like to you?"
  },
  {
    day: 16,
    week: 3,
    title: "Your Vision for the Future",
    focus: "Creating a clearer picture of the life you want to build",
    lesson: [
      "A vision is a picture of a possible future that gives your decisions direction. It does not need to predict exactly what will happen. Its purpose is to help you recognize what you want to move towards.",
      "Without a sense of direction, it can be easy to spend your time reacting to immediate demands. A personal vision can help you connect everyday choices with longer-term priorities.",
      "A useful vision includes more than achievements. Consider the kind of person you want to become, the relationships you want to develop, the skills you want to build and the environment in which you want to live.",
      "Your vision can change as you learn more about yourself. It is not a permanent contract. Think of it as a working direction that you can revisit and refine."
    ],
    practice: "Imagine your life three years from now. Write a short description of your ideal ordinary week. Include your work, finances, relationships, health, learning and free time. Focus on what matters to you rather than what looks impressive.",
    reflection: "Which part of your imagined future feels most important, and what does that reveal about your priorities?"
  },
  {
    day: 17,
    week: 3,
    title: "Setting Goals That Matter",
    focus: "Turning personal direction into achievable goals",
    lesson: [
      "Goals translate a broader direction into something you can act on. They can provide structure, focus and a way to recognize progress. However, a goal is most useful when it connects to something that genuinely matters to you.",
      "A goal that is too vague can be difficult to act on. A goal that is unrealistic can create unnecessary pressure. Clear goals describe what you want to do and give you a practical way to begin.",
      "The SMART framework is one popular approach: goals should be specific, measurable, achievable, relevant and time-bound. It is a planning tool rather than a guarantee of success.",
      "It can also help to separate outcomes from actions. You cannot control every result, but you can often control the steps you take, the skills you practise and the effort you invest."
    ],
    practice: "Choose one meaningful goal for the next 30 days. Write what you want to achieve, why it matters, how you will measure progress and the first three actions you can take. Make the first action small enough to begin today.",
    reflection: "Are your current goals connected to your values, or are you pursuing them mainly because you feel you should?"
  },
  {
    day: 18,
    week: 3,
    title: "Your Relationship with Money",
    focus: "Understanding the beliefs and emotions behind financial choices",
    lesson: [
      "Money is not only a mathematical subject. Financial decisions can also be influenced by emotions, habits, family experiences, social expectations and beliefs about security or success.",
      "Some people associate money with freedom and opportunity. Others associate it with pressure, conflict or uncertainty. These associations can influence spending, saving, earning and the way people talk about their financial goals.",
      "A financial behavior that looks irrational from the outside may make sense when you understand the emotion or belief behind it. Spending can sometimes provide temporary comfort, while avoiding financial information can temporarily reduce anxiety.",
      "Understanding your relationship with money does not require judging yourself. It begins with noticing your habits and asking whether they support the kind of financial life you want to build."
    ],
    practice: "Write down five beliefs or messages about money that you remember learning while growing up. Consider which ones you still believe, which ones you question and how they may influence your current financial choices.",
    reflection: "What does money represent to you personally: security, freedom, status, opportunity, responsibility or something else?"
  },
  {
    day: 19,
    week: 3,
    title: "Beliefs About What Is Possible",
    focus: "Examining assumptions about your abilities and opportunities",
    lesson: [
      "Your beliefs about what is possible can influence which opportunities you notice and which challenges you are willing to attempt. A belief such as 'I am not good at learning new skills' may discourage you before you have had a chance to practise.",
      "Psychologist Carol Dweck's research on mindsets distinguishes between fixed and growth-oriented beliefs about abilities. A growth mindset emphasizes that abilities can develop through learning, effective strategies and practice. It does not mean that effort alone guarantees every outcome.",
      "It is useful to distinguish between realistic limitations and assumptions that have never been tested. Some constraints are genuine, while others may reflect fear, past experiences or incomplete information.",
      "You can develop more flexible beliefs by treating challenges as opportunities to gather information. Instead of asking whether you are naturally capable, ask what you would need to learn, practise or change."
    ],
    practice: "Write down one belief that limits what you think you can achieve. Ask what evidence supports it, what evidence challenges it and what small experiment could help you test whether it is completely accurate.",
    reflection: "What would you attempt if you believed your abilities could develop through learning and practice?"
  },
  {
    day: 20,
    week: 3,
    title: "Making Decisions with Confidence",
    focus: "Developing a thoughtful approach to important choices",
    lesson: [
      "Every meaningful direction involves decisions. Some choices are small and reversible, while others have consequences that deserve more time and information.",
      "Uncertainty can make decision-making difficult. You may search for perfect certainty, worry about making the wrong choice or imagine every possible outcome. But complete certainty is rarely available in real life.",
      "A practical decision-making process starts by clarifying what matters, identifying realistic options, considering the likely consequences and recognizing what information is still missing.",
      "Confidence does not mean knowing that every decision will work out. It means being willing to make a considered choice, learn from its results and adjust when new information becomes available."
    ],
    practice: "Think of one decision you have been postponing. Write down the available options, the most important factors, the risks and what additional information would help. Decide on one next step, even if the final decision is not ready yet.",
    reflection: "Do you tend to make decisions too quickly, delay them for too long or rely heavily on other people's opinions? What would a more balanced approach look like?"
  },
  {
    day: 21,
    week: 3,
    title: "Your Personal Direction",
    focus: "Connecting your values, vision and goals",
    lesson: [
      "You have now explored your definition of success, your future vision, meaningful goals, money beliefs and decision-making. These areas are connected because they influence the direction in which you choose to invest your time and energy.",
      "A personal direction is not necessarily one specific career or destination. It can be a set of priorities that helps you decide what deserves your attention during different stages of life.",
      "Your direction becomes more useful when you connect it to action. A vision without practical steps can remain an idea, while small actions without direction can leave you feeling busy without making meaningful progress.",
      "You do not need to have everything figured out. A clearer next step is often enough. You can learn through experience and adjust your plans as your understanding develops."
    ],
    practice: "Review your work from Days 15–20. Write a personal direction statement of three to five sentences. Include what matters to you, what kind of future you want to build and three actions that could move you towards it.",
    reflection: "What is one decision you can make this week that brings your everyday life closer to the future you described?"
  },
    {
    day: 22,
    week: 4,
    title: "The Power of Small Habits",
    focus: "Understanding how small actions shape your future",
    lesson: [
      "Your everyday habits have a cumulative influence on your life. A single action may seem insignificant, but repeated behaviors can gradually shape your skills, health, relationships and financial situation.",
      "Habits often develop through repetition in a relatively consistent context. When a behavior is repeated in response to a familiar cue, it can become easier to perform with less deliberate effort.",
      "Large goals can feel overwhelming because they require many actions over time. Small habits reduce the barrier to getting started and give you opportunities to practise consistently.",
      "The goal is not to make every part of your life productive. It is to identify a few behaviors that genuinely support your priorities and make them easier to repeat."
    ],
    practice: "Choose one small habit that would support your future. Make it specific and easy enough to complete in five minutes or less. Decide when and where you will do it each day.",
    reflection: "Which small daily action could create a meaningful difference in your life if you continued it for six months?"
  },
  {
    day: 23,
    week: 4,
    title: "Building Self-Discipline",
    focus: "Learning to act even when motivation is low",
    lesson: [
      "Motivation is the desire or willingness to take action. It naturally changes depending on your emotions, energy, environment and circumstances. This makes it unreliable as the only foundation for long-term goals.",
      "Self-discipline involves following through on chosen actions even when you do not feel particularly motivated. It is not about ignoring your needs or forcing yourself to work constantly.",
      "One way to strengthen discipline is to reduce the number of decisions required to begin. A clear plan, a realistic schedule and a prepared environment can make it easier to follow through.",
      "Discipline also includes knowing when to rest and adjust. Sustainable consistency is more useful than repeatedly pushing yourself towards exhaustion."
    ],
    practice: "Choose one task you often postpone. Decide on a specific time to complete it tomorrow. Prepare everything you need in advance and commit to starting, even if you only work on it for ten minutes.",
    reflection: "What usually makes it difficult for you to follow through on commitments you make to yourself?"
  },
  {
    day: 24,
    week: 4,
    title: "Consistency Over Motivation",
    focus: "Creating progress through repeatable actions",
    lesson: [
      "Motivation can help you begin something new, but consistency helps you continue. Progress often comes from repeating manageable actions rather than relying on occasional periods of intense effort.",
      "A common mistake is setting a routine that only works on your best days. When your energy drops or your schedule changes, an overly demanding routine can become difficult to maintain.",
      "A more flexible approach includes a minimum version of your habit. For example, if your normal workout is thirty minutes, your minimum version might be five minutes of movement.",
      "Missing one day does not mean you have failed. What matters is how you respond afterwards. Returning to your routine without unnecessary self-criticism helps prevent one interruption from becoming a longer break."
    ],
    practice: "Choose one habit you want to maintain. Define your normal version and a smaller version for difficult days. Write down what you will do if you miss a day so you can return without giving up.",
    reflection: "Would your current routines still work during a stressful or unusually busy week?"
  },
  {
    day: 25,
    week: 4,
    title: "Managing Your Time and Energy",
    focus: "Aligning your priorities with your available resources",
    lesson: [
      "Time is limited, but energy and attention also influence what you can accomplish. Two hours spent when you are exhausted may produce a different result from two hours when you are rested and focused.",
      "Many people fill their schedules with tasks without considering which ones matter most. This can create a feeling of constant activity without meaningful progress.",
      "Prioritization means recognizing the difference between what is urgent and what is important. It also means accepting that you cannot give equal attention to every opportunity or responsibility.",
      "A realistic schedule should include recovery, flexibility and time for relationships and activities that bring meaning to your life. Rest is part of a sustainable system, not a reward you must earn."
    ],
    practice: "Write down your five main priorities for this week. Identify one task you can reduce, postpone or remove. Then choose the time of day when you usually have the most energy for your most important task.",
    reflection: "Where does most of your time and energy currently go, and does that reflect what you say matters most?"
  },
  {
    day: 26,
    week: 4,
    title: "Learning to Trust Yourself",
    focus: "Building self-trust through everyday commitments",
    lesson: [
      "Self-trust is the confidence that you can listen to yourself, make considered decisions and respond to challenges. It develops through experience rather than through positive statements alone.",
      "When you repeatedly make commitments that are unrealistic or ignore your own needs, it can become harder to trust your decisions. This does not mean you need to be perfect. It means learning to make promises that reflect your actual capacity.",
      "Keeping small commitments can strengthen the relationship you have with yourself. Completing a planned task, communicating a boundary or acknowledging that you need rest can all be meaningful examples.",
      "Self-trust also involves accepting that you will sometimes make mistakes. You can take responsibility, learn from an experience and make a different choice without treating one mistake as proof that you cannot rely on yourself."
    ],
    practice: "Make one small promise to yourself today. Choose something realistic and specific. Complete it and write down how following through affected the way you feel about your own reliability.",
    reflection: "What would change in your life if you trusted yourself a little more when making decisions and following through?"
  },
  {
    day: 27,
    week: 4,
    title: "Creating Your Personal System",
    focus: "Designing routines that support your goals",
    lesson: [
      "A goal describes an outcome you want to achieve. A system describes the repeated actions and structures that help you move towards it. Systems make progress less dependent on remembering everything or feeling motivated.",
      "For example, the goal might be to improve your financial situation. A supporting system could include reviewing your spending every Sunday, setting aside a planned amount when income arrives and learning one financial concept each week.",
      "A useful personal system should be simple enough to maintain. Too many rules, trackers and routines can create unnecessary work and make it harder to identify what actually helps.",
      "Your system should also be reviewed regularly. As your responsibilities and priorities change, some routines may need to change with them."
    ],
    practice: "Choose one important goal. Design a simple weekly system with three repeatable actions that support it. Decide when you will complete each action and how you will know whether you followed through.",
    reflection: "Which part of your daily or weekly life would benefit most from having a clearer system?"
  },
  {
    day: 28,
    week: 4,
    title: "Your Future Self",
    focus: "Connecting today's choices with the person you want to become",
    lesson: [
      "Your future self is the person you imagine becoming through time and experience. Thinking about this future identity can help you connect present decisions with longer-term priorities.",
      "It can be easy to treat the future as something separate from everyday life. However, many of the conditions you want to create are influenced by small decisions you make today.",
      "Research on future-self continuity explores how connected people feel to their future selves. Feeling a stronger connection may influence decisions involving long-term goals, although it does not determine behavior on its own.",
      "Instead of asking only what you want to achieve, consider what qualities and behaviors you want to practise. Becoming more patient, financially aware, curious or consistent can begin through ordinary actions."
    ],
    practice: "Write a letter from your perspective three years in the future. Describe what you have learned, which habits you developed, what challenges you handled and what you are grateful you started doing today.",
    reflection: "What is one choice your future self would probably thank you for making today?"
  },
  {
    day: 29,
    week: 4,
    title: "Your 30-Day Action Plan",
    focus: "Turning your insights into a realistic plan",
    lesson: [
      "You have spent the past month exploring your identity, patterns, direction and habits. The value of these insights depends partly on how you use them after the programme ends.",
      "A practical action plan helps turn broad intentions into specific behaviors. It should reflect your actual circumstances, available time and priorities rather than an ideal version of your schedule.",
      "It is often more effective to focus on a small number of meaningful priorities than to attempt to change everything simultaneously. Clear actions also make it easier to recognize progress and identify what needs adjusting.",
      "Your plan is not a test of your worth or discipline. It is a tool that you can revisit, learn from and improve as your life changes."
    ],
    practice: "Create a plan for the next 30 days. Choose three priorities: one related to understanding yourself, one related to your future or finances and one related to a daily habit. For each priority, write one weekly action and one way to track progress.",
    reflection: "Which three actions would have the greatest positive influence on your life over the next month?"
  },
  {
    day: 30,
    week: 4,
    title: "The Person You Are Becoming",
    focus: "Reflecting on your growth and choosing what comes next",
    lesson: [
      "Thirty days cannot answer every question about who you are or determine exactly where your life will go. Personal growth is an ongoing process shaped by experiences, decisions, relationships and changing priorities.",
      "Throughout this journey, you have explored how you see yourself, how patterns influence your behavior, what success means to you and how everyday actions can support your future.",
      "The most important outcome is not completing every exercise perfectly. It is developing a more thoughtful relationship with yourself and gaining practical ways to approach decisions, challenges and opportunities.",
      "You can return to these lessons whenever you need to reflect or adjust your direction. Your next chapter does not need to be perfect. It needs a starting point and a willingness to keep learning."
    ],
    practice: "Review your answers from all four weeks. Write down five things you learned about yourself, three changes you want to continue practising and one commitment you are making to your future self. Save this reflection so you can revisit it in 30 days.",
    reflection: "How has your understanding of yourself or your future changed during this journey, and what kind of person do you want to keep becoming?"
  },
];

export function getEssay(slug: string) {
  return essays.find((essay) => essay.slug === slug);
}

export function readingMinutes(paragraphs: string[]) {
  const words = paragraphs.join(" ").trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}




