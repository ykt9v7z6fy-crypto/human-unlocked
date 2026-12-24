
export type PremiumLesson = {
  day: number;
  week: number;
  title: string;
  focus: string;
  concept: string;
  science: string;
  realLife: string;
  practice: string;
  reflection: string[];
  takeaway: string;
};

export const premiumLessons: PremiumLesson[] = [
  {
    day: 1,
    week: 1,
    title: "Why You Think the Way You Do",
    focus: "Understanding your thought patterns",
    concept: "Your thoughts influence how you interpret situations, experience emotions and choose your actions. Learning to observe this process is the first step toward greater self-awareness.",
    science: "Cognitive psychology studies how people interpret information and how these interpretations influence emotional and behavioral responses. The same situation can lead to different reactions depending on a person's expectations, experiences and beliefs.",
    realLife: "Imagine sending someone a message and receiving no reply. One person may think they are being ignored, while another assumes the person is simply busy. The situation is the same, but the interpretation is different.",
    practice: "Today, notice three moments when you have a strong reaction. Write down what happened, what you thought, what you felt and how you responded. Try to separate the observable facts from your interpretation.",
    reflection: [
      "What thoughts do you tend to have when something does not go as expected?",
      "How often do you treat your first interpretation as if it were a fact?",
      "What might change if you paused before reacting?"
    ],
    takeaway: "You cannot always control what happens, but you can learn to examine how you interpret it."
  },
  {
    day: 2,
    week: 1,
    title: "How Your Brain Shapes Your Behavior",
    focus: "Understanding automatic responses",
    concept: "Your brain constantly processes information and helps you respond to your environment. Many familiar behaviors become automatic through repetition.",
    science: "Learning and neuroplasticity help explain how repeated experiences and actions can strengthen patterns of thinking and behavior. The brain is adaptable, although change takes practice and time.",
    realLife: "You may automatically reach for your phone whenever you feel bored. The action can happen before you consciously decide what you want to do.",
    practice: "Notice one behavior you perform almost automatically. Identify what usually happens immediately before it and what reward or relief may follow it.",
    reflection: [
      "Which behaviors do you repeat without thinking?",
      "What situations tend to trigger them?",
      "Which automatic behavior would you like to change?"
    ],
    takeaway: "Awareness creates an opportunity to make a different choice."
  },
  {
    day: 3,
    week: 1,
    title: "Understanding Your Emotions",
    focus: "Recognizing emotional patterns",
    concept: "Emotions provide information about your experiences, needs and interpretations. Understanding them can help you respond more intentionally.",
    science: "Emotions involve interacting brain processes, bodily responses, memories and interpretations. They are not simple instructions that you must automatically follow.",
    realLife: "Feeling frustrated does not necessarily mean you should quit a difficult task. It may signal that you need a break, a different strategy or clearer expectations.",
    practice: "Check in with yourself three times today. Name the emotion you notice, describe its intensity and write down what was happening when it appeared.",
    reflection: [
      "Which emotions are easiest for you to recognize?",
      "Which emotions do you tend to avoid or suppress?",
      "What might your emotions be communicating?"
    ],
    takeaway: "You can acknowledge an emotion without letting it make every decision for you."
  },
  {
    day: 4,
    week: 1,
    title: "The Psychology of Identity",
    focus: "Understanding how you see yourself",
    concept: "Your identity includes the beliefs, experiences, roles and values that influence how you understand who you are.",
    science: "Research on self-concept explores how people organize beliefs about themselves. These beliefs can influence motivation, choices and how new experiences are interpreted.",
    realLife: "If you repeatedly describe yourself as someone who is bad at learning, you may avoid opportunities that could challenge that belief.",
    practice: "Write down five descriptions you commonly use about yourself. Mark which ones reflect observable strengths or behaviors and which ones are assumptions you have made.",
    reflection: [
      "How would you describe yourself without mentioning your job, appearance or social role?",
      "Which beliefs about yourself might be outdated?",
      "Who are you becoming through your everyday choices?"
    ],
    takeaway: "Your current self-image is not a permanent limit on who you can become."
  },
  {
    day: 5,
    week: 1,
    title: "Why You Repeat Certain Patterns",
    focus: "Recognizing recurring behavior",
    concept: "Repeated patterns can develop when certain responses become familiar ways of dealing with situations, emotions or expectations.",
    science: "Behavioral learning research examines how cues, actions and consequences contribute to repeated behavior. Context and reinforcement can make some responses more likely over time.",
    realLife: "You may avoid difficult conversations because avoiding them brings immediate relief, even if the unresolved issue creates more stress later.",
    practice: "Choose one recurring behavior you would like to understand. Write down its trigger, your response, its immediate consequence and its longer-term consequence.",
    reflection: [
      "What situation seems to trigger this pattern?",
      "What does the behavior give you in the short term?",
      "What alternative response could you experiment with?"
    ],
    takeaway: "Understanding why a pattern exists is a useful starting point for changing it."
  },
  {
    day: 6,
    week: 1,
    title: "The Power of Self-Awareness",
    focus: "Observing yourself without judgment",
    concept: "Self-awareness involves noticing your thoughts, emotions, motives and behaviors with curiosity rather than immediately judging them.",
    science: "Psychological research distinguishes between different forms of self-awareness, including attention to internal experiences and awareness of how you appear to others.",
    realLife: "Instead of saying 'I always ruin things', you might notice 'I became anxious during that conversation and responded quickly.' The second description gives you more useful information.",
    practice: "During one challenging moment today, pause and describe what you are thinking, feeling and doing as neutrally as possible.",
    reflection: [
      "When do you find it hardest to observe yourself objectively?",
      "How do you usually speak to yourself after making a mistake?",
      "What would a more curious response sound like?"
    ],
    takeaway: "Self-awareness is not about criticizing yourself. It is about understanding yourself more clearly."
  },
  {
    day: 7,
    week: 1,
    title: "Your Inner World: Weekly Review",
    focus: "Connecting your discoveries",
    concept: "Reflection helps you connect individual observations and identify themes across your experiences.",
    science: "Metacognition refers to thinking about your own thinking. Reflecting on experiences can support learning and more deliberate decision-making.",
    realLife: "Looking back at a week of observations may reveal that certain situations repeatedly influence your confidence, mood or decisions.",
    practice: "Review your notes from Days 1–6. Identify three recurring patterns, two useful discoveries and one behavior you want to observe more closely.",
    reflection: [
      "What have you learned about your thought patterns?",
      "Which discovery surprised you most?",
      "What do you want to understand better next week?"
    ],
    takeaway: "Understanding yourself is an ongoing process built through small moments of honest observation."
  },
  {
    day: 8,
    week: 2,
    title: "Fixed vs. Growth Mindset",
    focus: "Understanding beliefs about ability",
    concept: "Your beliefs about whether abilities can develop may influence how you approach challenges, mistakes and learning.",
    science: "Carol Dweck's research examines implicit theories of intelligence and the distinction between more fixed and more growth-oriented beliefs. A growth mindset does not mean that effort alone guarantees success.",
    realLife: "After struggling with a new skill, you can conclude that you are incapable, or recognize that you are still learning and may need a different approach.",
    practice: "Write down one area where you feel limited. Rewrite one fixed statement as a realistic learning-oriented statement.",
    reflection: [
      "Where do you tend to believe your abilities cannot change?",
      "How do you usually react to mistakes?",
      "What could you learn by approaching one challenge differently?"
    ],
    takeaway: "A learning-oriented mindset makes room for development without promising effortless success."
  },
  {
    day: 9,
    week: 2,
    title: "The Psychology of Self-Confidence",
    focus: "Building confidence through experience",
    concept: "Confidence can develop through preparation, experience, realistic self-belief and repeated action.",
    science: "Albert Bandura's concept of self-efficacy describes people's beliefs about their ability to perform specific actions. Mastery experiences are an important source of self-efficacy.",
    realLife: "You may not feel confident before giving a presentation. Preparing and completing smaller presentations can gradually strengthen your belief in your ability.",
    practice: "Choose one area where you want more confidence. Define one small action you can complete within the next 24 hours.",
    reflection: [
      "What does confidence mean to you?",
      "Which past experience shows that you can learn difficult things?",
      "What action would help you build confidence through experience?"
    ],
    takeaway: "Confidence is not always something you need before acting. It can also grow because you act."
  },
  {
    day: 10,
    week: 2,
    title: "Why We Procrastinate",
    focus: "Understanding avoidance",
    concept: "Procrastination is often connected to how people manage uncomfortable emotions around a task, not simply a lack of discipline.",
    science: "Research on procrastination links it to emotion regulation, task aversiveness, impulsivity and difficulties with self-control.",
    realLife: "You might delay starting an important project because it feels overwhelming. Watching videos offers immediate relief, but the task remains unfinished.",
    practice: "Choose one task you have been avoiding. Break it into a first step that takes no more than ten minutes and complete that step today.",
    reflection: [
      "What feeling appears when you think about the task?",
      "What do you do instead of starting?",
      "How could you make the first step easier?"
    ],
    takeaway: "Reducing the emotional difficulty of starting can be more useful than waiting for motivation."
  },
  {
    day: 11,
    week: 2,
    title: "Motivation vs. Discipline",
    focus: "Acting beyond temporary motivation",
    concept: "Motivation can fluctuate. Supportive routines and manageable commitments can help you act even when enthusiasm is low.",
    science: "Motivation research examines internal and external drivers of behavior. Self-determination theory highlights autonomy, competence and relatedness as important psychological needs.",
    realLife: "You may feel excited about exercising at the beginning of a week but less motivated later. A realistic schedule can reduce the need to decide from scratch every day.",
    practice: "Choose one meaningful activity and assign it a realistic time and place for the next seven days.",
    reflection: [
      "What activities depend too heavily on your motivation?",
      "Which routines make good decisions easier?",
      "How can you make your commitment realistic?"
    ],
    takeaway: "Consistency is easier to build when your environment and routines support your intentions."
  },
  {
    day: 12,
    week: 2,
    title: "How Habits Shape Your Identity",
    focus: "Building supportive habits",
    concept: "Repeated actions can influence your routines and the way you see yourself.",
    science: "Habit research explores how repeated behaviors in consistent contexts can become increasingly automatic. Habits develop through repetition, not through a single moment of determination.",
    realLife: "Reading a few pages each evening may gradually become part of your normal routine when it is linked to an existing evening activity.",
    practice: "Choose one small habit. Attach it to an existing routine and define the smallest version you can realistically repeat.",
    reflection: [
      "Which current habits support the person you want to become?",
      "Which habits make your goals harder?",
      "What small action could you repeat consistently?"
    ],
    takeaway: "Small repeated actions can gradually shape the way you live."
  },
  {
    day: 13,
    week: 2,
    title: "The Science of Consistency",
    focus: "Making progress sustainable",
    concept: "Consistency does not mean perfect performance. It means returning to meaningful actions after interruptions.",
    science: "Behavior-change research highlights the role of repetition, environmental cues, realistic goals and self-monitoring in maintaining behavior.",
    realLife: "Missing one workout does not mean that your routine has failed. Returning to your next planned session is more useful than abandoning the plan.",
    practice: "Create a simple seven-day plan for one habit. Include a normal version and a smaller version for difficult days.",
    reflection: [
      "What usually interrupts your consistency?",
      "How do you respond when you miss a planned action?",
      "What would make your routine easier to maintain?"
    ],
    takeaway: "Sustainable progress includes the ability to begin again."
  },
  {
    day: 14,
    week: 2,
    title: "Becoming More Intentional: Weekly Review",
    focus: "Choosing actions consciously",
    concept: "Intentional behavior means making choices with greater awareness of your priorities instead of relying only on automatic reactions.",
    science: "Implementation intentions are specific if-then plans that connect a situation with a planned response. Research suggests they can help people translate intentions into action.",
    realLife: "If you plan to read more, you might decide: 'After breakfast, I will read for ten minutes before checking social media.'",
    practice: "Write three if-then plans for situations where you want to respond differently.",
    reflection: [
      "Which new behavior has been easiest to maintain?",
      "Where do your actions still conflict with your intentions?",
      "What is one change you want to carry into next week?"
    ],
    takeaway: "Clear plans help turn good intentions into observable actions."
  },
  {
    day: 15,
    week: 3,
    title: "What Truly Matters to You?",
    focus: "Discovering personal values",
    concept: "Values are guiding principles that help you decide what matters and how you want to behave.",
    science: "Values research, including work by Shalom Schwartz, explores how people prioritize broad motivational goals and how those priorities relate to choices.",
    realLife: "You may say that freedom is important but spend most of your time following expectations that leave little room for independent decisions.",
    practice: "Choose five values that matter most to you. For each one, write one behavior that would express it in everyday life.",
    reflection: [
      "Which values feel genuinely important to you?",
      "Which values may come from other people's expectations?",
      "Where could your daily choices better reflect your values?"
    ],
    takeaway: "Your values become meaningful when they influence how you live."
  },
  {
    day: 16,
    week: 3,
    title: "Identity vs. Expectations",
    focus: "Separating your choices from outside pressure",
    concept: "Social expectations can influence identity, decisions and the roles people feel they must fulfill.",
    science: "Social psychology examines conformity, social norms and the influence of groups on individual behavior.",
    realLife: "You may choose a career path because it is admired by others, even when your own interests point in another direction.",
    practice: "Write down three expectations you feel from other people. For each, consider whether you personally agree with it.",
    reflection: [
      "Whose approval influences your decisions most?",
      "Which expectations do you genuinely want to follow?",
      "What would you choose if you gave your own values more weight?"
    ],
    takeaway: "You can consider other people's perspectives without letting them define your entire direction."
  },
  {
    day: 17,
    week: 3,
    title: "Understanding Your Strengths",
    focus: "Recognizing your abilities",
    concept: "Strengths include skills, qualities and ways of thinking that help you navigate challenges and contribute meaningfully.",
    science: "Positive psychology studies character strengths, well-being and the conditions that support human functioning. Strengths are not fixed labels and can develop over time.",
    realLife: "Being curious may help you learn quickly, while persistence may help you continue when a project becomes difficult.",
    practice: "Identify three strengths using examples from real experiences. Ask yourself where each strength could be useful in the future.",
    reflection: [
      "What do people often appreciate about you?",
      "Which abilities have you developed through experience?",
      "Which strength would you like to use more intentionally?"
    ],
    takeaway: "Understanding your strengths helps you make more informed choices about how to grow."
  },
  {
    day: 18,
    week: 3,
    title: "Finding Your Direction",
    focus: "Creating a meaningful sense of direction",
    concept: "A sense of direction develops when you connect your interests, values, strengths and real-world possibilities.",
    science: "Goal-setting and motivation research suggests that specific, meaningful goals can help guide attention and behavior.",
    realLife: "Instead of deciding that you must have your entire future figured out, you can choose one area to explore through a small real-world experiment.",
    practice: "Write three possible directions for your next year. For each one, identify one small experiment that would help you learn whether it fits.",
    reflection: [
      "What subjects or activities naturally attract your curiosity?",
      "What kind of everyday life do you want to build?",
      "What can you test instead of trying to predict everything?"
    ],
    takeaway: "Direction can become clearer through exploration and deliberate action."
  },
  {
    day: 19,
    week: 3,
    title: "The Psychology of Decision-Making",
    focus: "Making more deliberate decisions",
    concept: "Decisions are influenced by available information, emotions, habits, assumptions and the way options are presented.",
    science: "Behavioral economics and cognitive psychology examine heuristics, biases and the limits of human decision-making.",
    realLife: "A discount can make an unnecessary purchase seem attractive because attention shifts toward the money supposedly saved rather than the actual need.",
    practice: "Choose one decision you are currently facing. Write down your options, the evidence for each and the assumptions you may be making.",
    reflection: [
      "Do you tend to decide too quickly or overthink?",
      "Which emotions influence your decisions most?",
      "What information would genuinely improve your decision?"
    ],
    takeaway: "Better decisions begin with recognizing what is influencing them."
  },
  {
    day: 20,
    week: 3,
    title: "Turning Goals Into Action",
    focus: "Creating actionable goals",
    concept: "A goal becomes more useful when it is connected to specific behaviors, realistic milestones and a way to review progress.",
    science: "Goal-setting research by Edwin Locke and Gary Latham examines how clear and challenging goals can influence performance under appropriate conditions.",
    realLife: "Wanting to improve your career is a broad ambition. Completing one relevant course or contacting one potential mentor is a specific action.",
    practice: "Choose one goal. Define why it matters, your next three actions, a realistic deadline and how you will measure progress.",
    reflection: [
      "Which goal matters most to you right now?",
      "What is the smallest meaningful next step?",
      "What obstacle should you prepare for?"
    ],
    takeaway: "A meaningful goal needs a practical path, not just a strong intention."
  },
  {
    day: 21,
    week: 3,
    title: "Designing Your Future: Weekly Review",
    focus: "Connecting values and future plans",
    concept: "Future planning becomes more grounded when it connects personal values with realistic decisions and repeatable actions.",
    science: "Research on possible selves and future-oriented thinking examines how images of the future can influence present motivation and behavior.",
    realLife: "A future in which you feel independent may require present choices involving skills, finances, relationships and daily routines.",
    practice: "Write a one-page description of the life you want to work toward. Then identify three actions for the next 30 days.",
    reflection: [
      "What has become clearer about your direction?",
      "Which part of your future vision feels most meaningful?",
      "What action can you take this week to move toward it?"
    ],
    takeaway: "Your future is not built in one decision. It develops through the choices you repeat."
  },
  {
    day: 22,
    week: 4,
    title: "Your Relationship With Money",
    focus: "Understanding financial beliefs",
    concept: "Your relationship with money can be influenced by upbringing, experiences, culture, personal beliefs and current circumstances.",
    science: "Behavioral economics and financial psychology study how emotions, beliefs and cognitive shortcuts influence financial decisions.",
    realLife: "Two people with similar incomes may make very different spending and saving choices because their priorities, experiences and sense of financial security differ.",
    practice: "Write down five beliefs you have about money. Consider where each belief came from and whether it helps you make decisions today.",
    reflection: [
      "What did you learn about money while growing up?",
      "What feelings do you associate with financial security?",
      "Which money belief would you like to examine more carefully?"
    ],
    takeaway: "Understanding your beliefs is a useful first step toward more conscious financial behavior."
  },
  {
    day: 23,
    week: 4,
    title: "The Psychology Behind Spending",
    focus: "Recognizing spending triggers",
    concept: "Spending decisions can be influenced by emotions, convenience, social pressure, advertising and immediate rewards.",
    science: "Behavioral economics explores present bias, mental accounting and other processes that influence how people evaluate spending choices.",
    realLife: "You might buy something after a stressful day because shopping offers a temporary sense of reward or distraction.",
    practice: "Review a few recent purchases. Note the context, your reason for buying and whether the purchase matched your priorities.",
    reflection: [
      "What situations make you more likely to spend impulsively?",
      "How do you distinguish a need from an emotional purchase?",
      "What simple pause could improve your decisions?"
    ],
    takeaway: "Recognizing spending triggers can help you make choices that better match your priorities."
  },
  {
    day: 24,
    week: 4,
    title: "Money Beliefs and Limiting Thoughts",
    focus: "Examining financial assumptions",
    concept: "Beliefs about wealth, success and financial ability can influence the opportunities people pursue and the decisions they make.",
    science: "Research on financial socialization examines how family, culture and experience contribute to financial attitudes and behavior.",
    realLife: "Believing that managing money is too complicated may discourage you from learning basic budgeting skills.",
    practice: "Choose one limiting belief about money. Write evidence that supports it, evidence that challenges it and a more balanced alternative.",
    reflection: [
      "Which money beliefs create unnecessary fear or avoidance?",
      "Where did these beliefs originate?",
      "What would a more balanced belief look like?"
    ],
    takeaway: "You can question an inherited belief without assuming that every new belief is automatically true."
  },
  {
    day: 25,
    week: 4,
    title: "Delayed Gratification",
    focus: "Balancing present and future needs",
    concept: "Delayed gratification involves choosing to postpone an immediate reward in favor of a potentially more valuable future outcome.",
    science: "Research on intertemporal choice examines how people evaluate rewards occurring at different points in time. Decisions are influenced by context, uncertainty and perceived trust in future outcomes.",
    realLife: "Saving a portion of your income may mean postponing a purchase today to create more financial flexibility later.",
    practice: "Choose one small decision where you can compare an immediate reward with a longer-term benefit. Write down both options and choose deliberately.",
    reflection: [
      "Where do you find it hardest to wait for a future reward?",
      "What makes a long-term goal feel worthwhile?",
      "How can you make future benefits easier to remember?"
    ],
    takeaway: "Good long-term decisions consider both present needs and future priorities."
  },
  {
    day: 26,
    week: 4,
    title: "Understanding Financial Habits",
    focus: "Building awareness of financial routines",
    concept: "Financial habits include everyday behaviors involving spending, saving, planning and reviewing money.",
    science: "Habit formation research suggests that repeated behaviors and environmental cues can influence financial routines just as they influence other everyday actions.",
    realLife: "Checking your account balance once a week can help you become more aware of your spending patterns and upcoming commitments.",
    practice: "Create a simple overview of your regular income, essential expenses, flexible spending and savings goals. Use your actual circumstances rather than an idealized budget.",
    reflection: [
      "Which financial habits currently support you?",
      "Where would greater awareness be useful?",
      "What simple routine could help you stay informed?"
    ],
    takeaway: "Financial awareness begins with understanding your actual situation."
  },
  {
    day: 27,
    week: 4,
    title: "The Foundations of Wealth Building",
    focus: "Understanding long-term financial foundations",
    concept: "Long-term financial stability is supported by financial knowledge, planning, risk awareness and decisions that fit your circumstances.",
    science: "Personal finance education covers concepts such as budgeting, emergency savings, compound interest, diversification and risk. Understanding these concepts does not remove uncertainty or guarantee returns.",
    realLife: "Before making an investment decision, understanding your debts, essential expenses, time horizon and ability to tolerate losses can help you evaluate the decision more responsibly.",
    practice: "Write three financial goals: one short-term, one medium-term and one long-term. Describe the next educational or practical step for each.",
    reflection: [
      "What does financial freedom mean in your circumstances?",
      "Which financial topic do you need to understand better?",
      "What is one realistic step toward greater financial stability?"
    ],
    takeaway: "Building wealth begins with informed decisions and a realistic understanding of risk."
  },
  {
    day: 28,
    week: 4,
    title: "Your Future, Your Decisions",
    focus: "Creating your personal 90-day growth blueprint",
    concept: "Lasting development requires connecting self-understanding with intentional action. The end of this program is the beginning of a longer process.",
    science: "Self-regulation research explores how people monitor their behavior, compare progress with goals and adjust their actions over time.",
    realLife: "You may finish this program with new insights about your habits, values and financial behavior. Turning those insights into a small number of consistent actions makes them more useful.",
    practice: "Create your 90-day blueprint. Choose one personal growth goal, one mindset goal, one direction goal and one financial education goal. For each, define your first action, a way to track progress and a weekly review time.",
    reflection: [
      "What is the most important thing you have learned about yourself?",
      "Which pattern do you want to change over the next 90 days?",
      "What kind of person do you want your everyday decisions to reflect?",
      "What is the first action you will take tomorrow?"
    ],
    takeaway: "You do not need to have your entire future figured out. You need a clear next step and the willingness to keep learning."
  }
];
