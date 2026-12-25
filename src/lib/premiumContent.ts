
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
  // WEEK 1 — THE PSYCHOLOGY OF YOU

  {
    day: 1,
    week: 1,
    title: "Why You Think the Way You Do",
    focus: "Understanding automatic thoughts and interpretation patterns",
    concept: "Your mind constantly interprets what happens around you. These interpretations can influence how you feel, respond and act. Many thoughts appear automatically, shaped by your experiences, expectations and beliefs. Learning to notice them creates an opportunity to understand yourself more clearly.",
    science: "Cognitive psychology explores how people process information and interpret experiences. Cognitive behavioural models examine relationships between situations, thoughts, emotions and behaviour. Automatic thoughts can be helpful, accurate or incomplete. They are one influence on emotional responses, alongside physical states, circumstances and previous experiences.",
    realLife: "Imagine sending someone a message and receiving no reply. Your first thought might be: 'They are ignoring me.' You might feel rejected and withdraw. Another interpretation could be: 'They might be busy.' The situation has not changed, but the meaning you assign to it may influence your response. Neither interpretation is automatically a fact.",
    practice: "Notice three moments today when you experience a noticeable emotional reaction. For each, write down: 1. What objectively happened? 2. What was your immediate interpretation? 3. What did you feel? 4. How did you respond? 5. What else could explain the situation? Do not judge yourself or force positive thinking. Simply observe.",
    reflection: [
      "What thoughts tend to appear when something does not go as expected?",
      "When do you mistake your first interpretation for an established fact?",
      "How might your response change if you paused before reacting?"
    ],
    takeaway: "Your first thought is not always the complete truth. Understanding your interpretations gives you more freedom in how you respond."
  },
  {
    day: 2,
    week: 1,
    title: "How Your Brain Shapes Your Behavior",
    focus: "Understanding automatic responses and learned behaviors",
    concept: "Your brain processes information, recognizes familiar situations and prepares responses. Through repetition, certain actions become familiar and may require less conscious effort. This helps explain why you sometimes repeat behaviors without actively deciding to do so.",
    science: "Neuroplasticity describes the brain's ability to change in response to learning and experience. Habit research also examines how repeated associations between cues, actions and outcomes can make behaviors more automatic. These processes do not mean that habits are permanent or that change is effortless. New patterns generally require practice, repetition and supportive conditions.",
    realLife: "Imagine reaching for your phone whenever you feel bored. Perhaps checking it has repeatedly provided stimulation or distraction. Over time, boredom itself may become a cue for checking your screen, even when you had intended to do something else.",
    practice: "Choose one behavior you often perform automatically. Observe it today without judging yourself. Write down: 1. What triggers it? 2. What do you do? 3. What immediate reward or relief follows? 4. What alternative response could you try next time?",
    reflection: [
      "Which behaviors do you repeat without consciously deciding to?",
      "What situations, feelings or environmental cues tend to trigger them?",
      "Which automatic response would you most like to understand or change?"
    ],
    takeaway: "By understanding the cues and consequences behind a behavior, you can begin experimenting with new responses."
  },
  {
    day: 3,
    week: 1,
    title: "Understanding Your Emotions",
    focus: "Recognizing and interpreting emotional experiences",
    concept: "Emotions are complex responses to experiences. They can involve thoughts, bodily sensations, memories and impulses to act. Rather than treating emotions as commands, you can learn to recognize them, understand their context and decide how to respond.",
    science: "Emotion research examines how brain processes, bodily responses, attention, memory and interpretation interact. Different psychological theories explain emotional experiences in different ways. There is no single explanation for every emotion, and the same situation can produce different responses in different people.",
    realLife: "You receive unexpected criticism and immediately feel frustrated. You might want to defend yourself or leave the conversation. After pausing, you may recognize that the frustration is connected to feeling misunderstood. Understanding this does not mean the criticism is correct, but it can help you choose a more useful response.",
    practice: "Complete three emotional check-ins today. Each time, write down: 1. What happened? 2. What emotion do you notice? 3. Where do you notice it physically? 4. What thoughts accompany it? 5. What might you need right now? Allow the emotion to exist without immediately trying to eliminate it.",
    reflection: [
      "Which emotions are easiest for you to recognize?",
      "Which emotions do you tend to avoid, minimize or hide?",
      "What changes when you become curious about an emotion instead of judging it?"
    ],
    takeaway: "An emotion deserves attention, but it does not have to make every decision for you."
  },
  {
    day: 4,
    week: 1,
    title: "The Psychology of Identity",
    focus: "Understanding how you see yourself",
    concept: "Your identity is shaped by experiences, relationships, roles, memories, values and beliefs about who you are. Your self-image influences what you consider possible, how you interpret feedback and which opportunities you pursue. It can evolve as you gain new experiences.",
    science: "Research on self-concept explores how people organize beliefs and knowledge about themselves. Self-schemas can influence attention, memory and interpretation. However, identity is complex and cannot be reduced to one label or personality description.",
    realLife: "If you repeatedly describe yourself as someone who is bad at learning, you may avoid challenging opportunities. When you begin to recognize that you have learned difficult things before, you create room for a more flexible understanding of yourself.",
    practice: "Write down five statements that describe how you see yourself. For each statement, ask: Is this based on observable evidence, a past experience, someone else's opinion or an assumption? Choose one description you would like to examine more carefully.",
    reflection: [
      "How would you describe yourself without mentioning your job, appearance or social role?",
      "Which beliefs about yourself might be based on an outdated experience?",
      "What qualities are you developing through your everyday choices?"
    ],
    takeaway: "Your current self-image describes part of your experience. It does not have to define the limits of your future."
  },
  {
    day: 5,
    week: 1,
    title: "Why You Repeat Certain Patterns",
    focus: "Recognizing recurring behavioral cycles",
    concept: "Repeated patterns can develop when familiar responses become ways of managing situations, emotions or expectations. A behavior may continue because it provides an immediate benefit, even when its longer-term consequences are unhelpful.",
    science: "Learning theories examine how cues, actions and consequences influence future behavior. Reinforcement can increase the likelihood of a response being repeated. Avoidance can also be reinforced when it provides immediate relief from discomfort.",
    realLife: "You avoid a difficult conversation because you do not want to experience conflict. Avoiding it brings temporary relief, but the unresolved issue remains and may create more stress. The short-term benefit can help explain why the pattern continues.",
    practice: "Choose one recurring behavior you would like to understand. Map it out: 1. What happened before it? 2. What did you do? 3. What immediate benefit did you receive? 4. What was the longer-term consequence? 5. What alternative response could you experiment with?",
    reflection: [
      "Which situations repeatedly lead you to respond in the same way?",
      "What does this response provide in the short term?",
      "What might change if you experimented with a different response?"
    ],
    takeaway: "Understanding what maintains a pattern is often more useful than simply telling yourself to stop."
  },
  {
    day: 6,
    week: 1,
    title: "The Power of Self-Awareness",
    focus: "Observing yourself with curiosity rather than judgment",
    concept: "Self-awareness involves noticing your thoughts, emotions, motives and behaviors. It can help you recognize what influences your decisions and identify differences between your intentions and your actual actions. The goal is understanding, not constant self-analysis.",
    science: "Psychological research examines different forms of self-awareness, including attention to internal experiences and awareness of how others perceive us. Reflection can support learning, but excessive self-focus can sometimes become unhelpful rumination. Balanced self-observation is more useful than endless analysis.",
    realLife: "After a disagreement, you might think: 'I always ruin conversations.' A more observational description could be: 'I felt defensive when I heard that comment and interrupted before understanding the other person.' The second description identifies something you can learn from.",
    practice: "During one challenging moment today, pause and describe what is happening as neutrally as possible. Separate the facts, your thoughts, your emotions and your behavior. Finish by writing one thing you could learn from the experience.",
    reflection: [
      "When is it hardest for you to observe yourself without judgment?",
      "How do you usually speak to yourself after making a mistake?",
      "What is the difference between useful reflection and unhelpful overthinking for you?"
    ],
    takeaway: "Self-awareness is not about criticizing every action. It is about seeing your experiences clearly enough to learn from them."
  },
  {
    day: 7,
    week: 1,
    title: "Your Inner World: Weekly Review",
    focus: "Connecting your discoveries about yourself",
    concept: "Individual observations become more useful when you connect them and look for recurring themes. A weekly review can help you identify patterns without assuming that one difficult moment defines your personality.",
    science: "Metacognition refers to awareness and understanding of your own thinking processes. Reflection and self-monitoring can support learning, although conclusions should remain open to revision as new information becomes available.",
    realLife: "Looking back at several experiences may reveal that uncertainty often makes you seek reassurance, or that you feel more confident when you have time to prepare. These observations can help you understand what supports or challenges you.",
    practice: "Review your notes from Days 1–6. Identify three patterns you noticed, two discoveries that surprised you and one question you want to explore further. Choose one small observation to continue tracking next week.",
    reflection: [
      "What have you learned about your thought patterns and emotional responses?",
      "Which discovery surprised you most?",
      "What would you like to understand more deeply about yourself?"
    ],
    takeaway: "Self-understanding develops through repeated observation, reflection and a willingness to update what you believe about yourself."
  },

  // WEEK 2 — THE POWER OF MINDSET

  {
    day: 8,
    week: 2,
    title: "Fixed vs. Growth Mindset",
    focus: "Understanding beliefs about your ability to develop",
    concept: "People can hold different beliefs about whether abilities are fixed or can develop. These beliefs may influence how they interpret challenges, mistakes and feedback. A learning-oriented perspective makes room for improvement without pretending that every goal is equally achievable.",
    science: "Carol Dweck's research examines implicit theories of intelligence and the distinction between more fixed and more growth-oriented beliefs. Research suggests that mindset interventions can have context-dependent effects. A growth mindset does not mean that effort alone guarantees success; strategies, support, resources and circumstances also matter.",
    realLife: "You struggle with a new skill and think: 'I am simply not good at this.' A more learning-oriented response might be: 'I have not developed this skill yet. I need to understand what is difficult and try a different approach.'",
    practice: "Choose one area where you feel limited. Write down the belief you currently hold, the evidence behind it and what you have not yet tried. Create a realistic learning-oriented alternative and identify one action that could test it.",
    reflection: [
      "Where do you tend to believe your abilities cannot change?",
      "How do you usually respond when you make a mistake?",
      "What could you learn by approaching one challenge as a developing skill?"
    ],
    takeaway: "A growth-oriented mindset helps you remain open to learning while staying realistic about effort and limitations."
  },
  {
    day: 9,
    week: 2,
    title: "The Psychology of Self-Confidence",
    focus: "Developing confidence through experience",
    concept: "Confidence is not one universal feeling. You may feel capable in one area and uncertain in another. Confidence can develop through preparation, experience, feedback and learning to evaluate your abilities realistically.",
    science: "Albert Bandura's concept of self-efficacy describes people's beliefs about their ability to organize and perform actions in specific situations. Mastery experiences, observing others, encouragement and interpretations of emotional states can all influence self-efficacy.",
    realLife: "You feel nervous about giving a presentation. Instead of waiting until you feel completely confident, you prepare, practice with a friend and gradually take on similar situations. Each experience gives you more information about what you can do and what you still need to improve.",
    practice: "Choose one area where you want to build confidence. Write down what the specific action requires, what you already know and what you need to practice. Complete one manageable action within the next 24 hours.",
    reflection: [
      "In which situations do you feel most capable, and why?",
      "Which past experience demonstrates your ability to learn something difficult?",
      "What is one action that could build confidence through real experience?"
    ],
    takeaway: "Confidence does not always need to come before action. It can also develop through preparation, practice and experience."
  },
  {
    day: 10,
    week: 2,
    title: "Why We Procrastinate",
    focus: "Understanding avoidance and task resistance",
    concept: "Procrastination involves delaying an intended action despite expecting that the delay may create problems. It can be connected to uncomfortable emotions, uncertainty, task difficulty, perfectionism or difficulty regulating attention.",
    science: "Research on procrastination explores emotion regulation, impulsivity, task aversiveness and self-regulation. Delaying a task can provide immediate relief from discomfort, which may reinforce avoidance even when it creates longer-term costs.",
    realLife: "You delay starting an important project because it feels overwhelming. Watching videos offers an immediate distraction and temporarily reduces the pressure. Later, the unfinished task may create even more stress.",
    practice: "Choose one task you have been avoiding. Write down what makes it difficult to start. Break it into a first step that takes no more than ten minutes. Remove one obstacle, set a specific starting time and complete that first step.",
    reflection: [
      "What feeling appears when you think about the task you are avoiding?",
      "What do you usually do instead, and what does that provide in the short term?",
      "How could you make starting easier without waiting for motivation?"
    ],
    takeaway: "Understanding the discomfort behind procrastination can help you make the first step more manageable."
  },
  {
    day: 11,
    week: 2,
    title: "Motivation vs. Discipline",
    focus: "Understanding what supports consistent action",
    concept: "Motivation can change with mood, energy and circumstances. Discipline is often described as acting despite fluctuations in motivation, but sustainable behavior also depends on realistic expectations, supportive environments and meaningful reasons for acting.",
    science: "Self-determination theory, developed by Edward Deci and Richard Ryan, emphasizes autonomy, competence and relatedness as important psychological needs. Motivation can differ in quality: actions connected to personal values may feel different from actions driven mainly by external pressure.",
    realLife: "You want to exercise regularly but your enthusiasm changes throughout the week. A realistic schedule, an activity you enjoy and a convenient environment may make exercise easier to maintain than relying on motivation alone.",
    practice: "Choose one activity that matters to you. Define a realistic version that takes 10–20 minutes. Decide when and where you will do it, and identify one obstacle you can reduce beforehand.",
    reflection: [
      "Which activities depend too heavily on your motivation?",
      "Do your current goals feel personally meaningful or mostly driven by outside expectations?",
      "What could make one important routine easier to maintain?"
    ],
    takeaway: "Consistent action is supported by meaningful goals, realistic routines and an environment that makes starting easier."
  },
  {
    day: 12,
    week: 2,
    title: "How Habits Shape Your Identity",
    focus: "Building habits that support the person you want to become",
    concept: "Habits are repeated behaviors that can become more automatic in familiar contexts. They influence how you spend your time and can gradually shape the way you understand yourself. However, one habit does not define your entire identity.",
    science: "Habit research explores how repetition in consistent contexts can strengthen associations between cues and actions. Automaticity develops at different rates depending on the behavior, person and environment. There is no universal number of days required to form a habit.",
    realLife: "Reading a few pages after breakfast may gradually become part of your routine because the existing activity acts as a cue. Over time, reading may require less effort to initiate than when you first started.",
    practice: "Choose one small habit that supports a goal. Attach it to an existing routine. Define the smallest version you can realistically repeat, and decide how you will respond if you miss a day.",
    reflection: [
      "Which current habits support the person you want to become?",
      "Which repeated behaviors make your goals harder?",
      "What small habit could you begin practicing in your existing routine?"
    ],
    takeaway: "Small repeated actions can influence your everyday life, especially when they fit naturally into your environment."
  },
  {
    day: 13,
    week: 2,
    title: "The Science of Consistency",
    focus: "Making progress sustainable",
    concept: "Consistency does not mean performing perfectly every day. It means returning to meaningful actions after interruptions and adjusting your approach when your original plan does not fit reality.",
    science: "Behavior-change research examines repetition, environmental cues, goal-setting, self-monitoring and feedback. These factors can support maintenance, but behavior change is influenced by personal circumstances and is rarely a perfectly linear process.",
    realLife: "You miss two planned workouts because of a busy week. Instead of deciding that your routine has failed, you return to your next planned session and consider whether the schedule needs adjusting.",
    practice: "Create a seven-day plan for one habit. Define a normal version and a smaller version for difficult days. Decide what you will do if you miss a planned session, and choose one way to track your progress.",
    reflection: [
      "What usually interrupts your consistency?",
      "How do you respond when you miss a planned action?",
      "What would make your routine more flexible and sustainable?"
    ],
    takeaway: "Sustainable progress is not about never losing momentum. It is about learning how to return."
  },
  {
    day: 14,
    week: 2,
    title: "Becoming More Intentional: Weekly Review",
    focus: "Turning intentions into deliberate actions",
    concept: "Intentional behavior means making choices with greater awareness of your priorities. Instead of relying only on good intentions, you can prepare for situations where your habits or circumstances might pull you in another direction.",
    science: "Implementation intentions are specific if-then plans that connect a situation with a planned response. Research suggests that these plans can help bridge the gap between intentions and action, although they do not remove every obstacle.",
    realLife: "You want to read more but often end up checking your phone after breakfast. An if-then plan could be: 'If I finish breakfast, then I will read for ten minutes before opening social media.'",
    practice: "Review your notes from Days 8–13. Write three if-then plans for situations where you want to respond differently. Make each plan specific enough that you know exactly what action to take.",
    reflection: [
      "Which new behavior has been easiest to maintain, and why?",
      "Where do your actions still conflict with your intentions?",
      "What is one change you want to carry into the next week?"
    ],
    takeaway: "Clear plans make it easier to translate intentions into actions when real situations arise."
  },

  // WEEK 3 — THE ART OF DIRECTION

  {
    day: 15,
    week: 3,
    title: "What Truly Matters to You?",
    focus: "Discovering personal values",
    concept: "Values are guiding principles that help you decide what matters and how you want to behave. They are different from goals: a goal can be completed, while a value can continue guiding your choices throughout life.",
    science: "Values research, including the work of Shalom Schwartz, examines broad motivational goals and how people prioritize them. Values can influence decisions, but they do not always predict behavior perfectly. Circumstances, competing priorities and available opportunities also matter.",
    realLife: "You may say that freedom is important but spend most of your time following expectations that leave little room for independent decisions. This does not necessarily mean your value is wrong; it may reveal a gap between what matters to you and how your life is currently structured.",
    practice: "Choose five values that matter most to you. For each, write one observable behavior that would express it in everyday life. Then identify one area where your actions already reflect those values and one area where they do not.",
    reflection: [
      "Which values feel genuinely important to you?",
      "Which values might come from other people's expectations?",
      "Where could your daily choices better reflect what matters to you?"
    ],
    takeaway: "Values become meaningful when they guide real choices, not just the way you describe yourself."
  },
  {
    day: 16,
    week: 3,
    title: "Identity vs. Expectations",
    focus: "Separating your choices from outside pressure",
    concept: "Family, culture, friendships and social environments can influence what people believe they should do. Understanding these influences helps you distinguish between expectations you genuinely accept and expectations you follow mainly to avoid judgment.",
    science: "Social psychology examines conformity, social norms and group influence. People may adjust their behavior to gain acceptance, avoid disapproval or obtain information about what is appropriate. Social influence is not always negative; it can also support learning and belonging.",
    realLife: "You consider a career path because people around you admire it, even though your interests point in another direction. Exploring the reasons behind your preference can help you decide whether the path genuinely fits your priorities.",
    practice: "Write down three expectations you feel from other people. For each, ask: Who does this expectation come from? Do I agree with it? What would I choose if I considered my own values alongside other people's perspectives?",
    reflection: [
      "Whose approval influences your decisions most?",
      "Which expectations do you genuinely want to follow?",
      "Where would you like to make a decision based more on your own values?"
    ],
    takeaway: "You can respect other people's perspectives without allowing every expectation to define your direction."
  },
  {
    day: 17,
    week: 3,
    title: "Understanding Your Strengths",
    focus: "Recognizing your abilities and resources",
    concept: "Strengths include skills, qualities and ways of thinking that help you navigate challenges and contribute meaningfully. They are not permanent labels. Many strengths can be developed, refined and applied differently across situations.",
    science: "Positive psychology studies character strengths, well-being and conditions that support human functioning. Strength-based approaches can help people recognize useful personal resources, but strengths should be considered in context rather than treated as fixed personality categories.",
    realLife: "Your curiosity may help you explore unfamiliar subjects, while persistence may help you continue when a project becomes difficult. These qualities can be useful in different ways depending on the situation.",
    practice: "Identify three strengths using specific examples from your life. For each strength, write down a situation where you used it, what it helped you accomplish and where it could be useful in the future.",
    reflection: [
      "What do people often appreciate about the way you think or act?",
      "Which abilities have you developed through experience?",
      "Which strength would you like to use more intentionally?"
    ],
    takeaway: "Understanding your strengths helps you recognize the resources you already have and decide how to develop them further."
  },
  {
    day: 18,
    week: 3,
    title: "Finding Your Direction",
    focus: "Creating a meaningful sense of direction",
    concept: "A sense of direction develops when you connect your interests, values, strengths and real-world possibilities. You do not need to predict your entire future. You can learn about possible directions through exploration and experience.",
    science: "Research on goals, motivation and possible selves examines how people's ideas about their future can influence present behavior. Future-oriented thinking may support motivation, but useful planning also needs to account for uncertainty and practical constraints.",
    realLife: "Instead of deciding that you must know exactly what career you want, you could explore an area that interests you through a short course, a small project or a conversation with someone working in that field.",
    practice: "Write down three possible directions for the next year. For each, identify: 1. Why it interests you. 2. Which values or strengths it connects with. 3. One small experiment that could help you learn whether it fits.",
    reflection: [
      "What subjects or activities naturally attract your curiosity?",
      "What kind of everyday life would you like to build?",
      "What could you test instead of trying to predict everything in advance?"
    ],
    takeaway: "Direction becomes clearer when you combine reflection with real-world exploration."
  },
  {
    day: 19,
    week: 3,
    title: "The Psychology of Decision-Making",
    focus: "Understanding what influences your choices",
    concept: "Decisions are influenced by available information, emotions, habits, assumptions and the way options are presented. Understanding these influences can help you slow down when a decision deserves more attention.",
    science: "Cognitive psychology and behavioral economics examine heuristics, biases and limits in human decision-making. Mental shortcuts can help us make decisions efficiently, but they can sometimes produce predictable errors, particularly when information is incomplete or situations are emotionally charged.",
    realLife: "A discount can make an unnecessary purchase seem attractive because your attention shifts toward the money supposedly saved rather than whether you need the product or can afford it.",
    practice: "Choose one meaningful decision you are currently facing. Write down your options, the evidence for each, your assumptions, the possible consequences and what additional information would genuinely help.",
    reflection: [
      "Do you tend to make decisions too quickly or overthink them?",
      "Which emotions influence your decisions most?",
      "What information would genuinely improve one decision you are facing?"
    ],
    takeaway: "Better decisions begin with recognizing the information, assumptions and emotions influencing your choices."
  },
  {
    day: 20,
    week: 3,
    title: "Turning Goals Into Action",
    focus: "Creating clear and actionable goals",
    concept: "A goal becomes more useful when it is connected to specific behaviors, realistic milestones and a way to review progress. Clear goals help you direct attention, but they should remain flexible enough to adapt when circumstances change.",
    science: "Goal-setting research by Edwin Locke and Gary Latham examines how specific and challenging goals can influence performance under appropriate conditions. Feedback, commitment, ability and task complexity also matter. A goal that is unrealistic or poorly supported can become discouraging rather than motivating.",
    realLife: "Wanting to improve your career is a broad ambition. Completing one relevant course, building a small portfolio project or contacting a potential mentor are more specific actions that can move you forward.",
    practice: "Choose one goal that matters to you. Write down why it matters, your next three actions, a realistic deadline, the resources you need and how you will measure progress. Make the first action small enough to begin within 48 hours.",
    reflection: [
      "Which goal matters most to you right now?",
      "What is the smallest meaningful next step?",
      "What obstacle should you prepare for?"
    ],
    takeaway: "A meaningful goal needs a practical path, useful feedback and room to adjust."
  },
  {
    day: 21,
    week: 3,
    title: "Designing Your Future: Weekly Review",
    focus: "Connecting your values, strengths and future plans",
    concept: "Future planning becomes more grounded when it connects personal values with realistic decisions and repeatable actions. Your vision can provide direction without becoming a rigid expectation that every detail must happen exactly as imagined.",
    science: "Research on possible selves and future-oriented thinking examines how images of the future can influence present motivation and behavior. The usefulness of future planning depends partly on whether desired outcomes are translated into realistic actions and adjusted using feedback.",
    realLife: "A future in which you feel independent may involve developing skills, understanding your finances, building supportive relationships and creating daily routines that fit your priorities.",
    practice: "Write a one-page description of the life you would like to work toward. Include your everyday routines, work, relationships, learning and personal priorities. Then identify three actions you can take during the next 30 days.",
    reflection: [
      "What has become clearer about your direction?",
      "Which part of your future vision feels most meaningful?",
      "What action can you take this week to move toward it?"
    ],
    takeaway: "Your future is not built in one decision. It develops through choices, experiences and adjustments over time."
  },

  // WEEK 4 — THE PSYCHOLOGY OF WEALTH

  {
    day: 22,
    week: 4,
    title: "Your Relationship With Money",
    focus: "Understanding financial beliefs and experiences",
    concept: "Your relationship with money can be influenced by upbringing, personal experiences, culture, social environment and current circumstances. These influences may shape how you think about spending, saving, security and success.",
    science: "Financial psychology and behavioral economics examine how emotions, beliefs, experiences and cognitive shortcuts influence financial decisions. Financial socialization research also explores how family and social environments contribute to financial attitudes and habits.",
    realLife: "Two people with similar incomes may make very different spending and saving choices. One may prioritize financial security, while another may prioritize experiences. Their decisions can reflect different histories, needs and priorities.",
    practice: "Write down five beliefs you have about money. For each, consider where it came from, whether it reflects your current circumstances and how it influences your decisions. Avoid labeling beliefs as automatically good or bad.",
    reflection: [
      "What did you learn about money while growing up?",
      "What feelings do you associate with financial security?",
      "Which money belief would you like to examine more carefully?"
    ],
    takeaway: "Understanding your financial beliefs is a useful first step toward making more conscious decisions."
  },
  {
    day: 23,
    week: 4,
    title: "The Psychology Behind Spending",
    focus: "Recognizing emotional and situational spending triggers",
    concept: "Spending decisions are not always based on practical needs. Emotions, convenience, social pressure, advertising, habits and immediate rewards can all influence what people buy and when they buy it.",
    science: "Behavioral economics explores present bias, mental accounting, framing and other processes that influence spending decisions. Emotional states and environmental cues can also affect purchasing behavior. These influences vary across people and situations.",
    realLife: "After a stressful day, you buy something online because the purchase gives you a temporary sense of excitement or distraction. The immediate reward may feel more noticeable than the longer-term effect on your budget.",
    practice: "Review three recent purchases. For each, write down what you bought, what was happening beforehand, what influenced the decision and whether the purchase matched your priorities. Identify one situation where a pause could help.",
    reflection: [
      "What situations make you more likely to spend impulsively?",
      "How do you distinguish a practical need from an emotional purchase?",
      "What simple pause or question could improve your spending decisions?"
    ],
    takeaway: "Recognizing spending triggers can help you make decisions that better match your needs and priorities."
  },
  {
    day: 24,
    week: 4,
    title: "Money Beliefs and Limiting Thoughts",
    focus: "Examining assumptions about wealth and financial ability",
    concept: "Beliefs about wealth, success and financial ability can influence the opportunities people pursue and the decisions they make. Some beliefs may reflect real obstacles, while others may be assumptions that deserve closer examination.",
    science: "Research on financial socialization examines how family, culture and experience contribute to financial attitudes and behavior. Cognitive psychology also explores how beliefs influence attention, interpretation and decision-making. Examining a belief does not mean assuming the opposite is true.",
    realLife: "You believe that managing money is too complicated, so you avoid learning about budgeting. This avoidance keeps the subject unfamiliar and may strengthen your original belief. Breaking the topic into manageable steps can help you gather new evidence.",
    practice: "Choose one limiting belief about money. Write down: 1. The belief itself. 2. Evidence that supports it. 3. Evidence that challenges it. 4. What you do not yet know. 5. A more balanced statement that reflects the available evidence.",
    reflection: [
      "Which money beliefs create unnecessary fear or avoidance?",
      "Where might these beliefs have originated?",
      "What would a more balanced and realistic belief look like?"
    ],
    takeaway: "You can question an inherited belief without assuming that the opposite belief is automatically true."
  },
  {
    day: 25,
    week: 4,
    title: "Delayed Gratification",
    focus: "Balancing present and future priorities",
    concept: "Delayed gratification involves postponing an immediate reward in favor of a potentially more valuable future outcome. It is not about denying every present need. It is about considering how today's choices relate to future priorities.",
    science: "Research on intertemporal choice examines how people evaluate rewards occurring at different points in time. Present bias describes the tendency to give greater weight to immediate outcomes. Decisions are also influenced by uncertainty, available resources and confidence that future rewards will actually occur.",
    realLife: "Saving a portion of your income may mean postponing a purchase today to create more financial flexibility later. However, a balanced decision also considers current needs and whether the purchase is genuinely important.",
    practice: "Choose one small decision where you can compare an immediate reward with a longer-term benefit. Write down both options, the likely consequences and how each fits your priorities. Make a deliberate choice without judging yourself.",
    reflection: [
      "Where do you find it hardest to balance immediate and future rewards?",
      "What makes a long-term goal feel worthwhile to you?",
      "How can you make future benefits easier to consider when making everyday decisions?"
    ],
    takeaway: "Good long-term decisions consider both present needs and future priorities."
  },
  {
    day: 26,
    week: 4,
    title: "Understanding Financial Habits",
    focus: "Building awareness of everyday financial routines",
    concept: "Financial habits include everyday behaviors involving spending, saving, planning and reviewing money. Understanding your actual routines can help you identify what supports your financial stability and where small changes might be useful.",
    science: "Habit research suggests that repeated behaviors and environmental cues can influence financial routines just as they influence other everyday actions. Self-monitoring and clear feedback can help people understand patterns, although financial behavior is also shaped by income, obligations and circumstances.",
    realLife: "Checking your account balance once a week and reviewing upcoming expenses can help you understand where your money is going. This is not about monitoring every cent; it is about having enough information to make informed decisions.",
    practice: "Create a simple overview of your regular income, essential expenses, flexible spending and savings goals. Use your actual circumstances rather than an idealized budget. Identify one area where greater awareness would help.",
    reflection: [
      "Which financial habits currently support you?",
      "Where would greater awareness be useful?",
      "What simple weekly routine could help you stay informed about your finances?"
    ],
    takeaway: "Financial awareness begins with understanding your actual situation rather than judging yourself against an ideal."
  },
  {
    day: 27,
    week: 4,
    title: "The Foundations of Wealth Building",
    focus: "Understanding long-term financial foundations",
    concept: "Long-term financial stability is supported by financial knowledge, planning, risk awareness and decisions that fit your circumstances. Wealth building is not one technique or guaranteed outcome; it is a process influenced by time, resources, opportunities and uncertainty.",
    science: "Personal finance education covers budgeting, emergency savings, debt, compound interest, diversification and risk. Compound growth can increase the value of money over time, but investment returns are uncertain and losses are possible. Diversification can reduce some forms of risk but cannot eliminate all risk.",
    realLife: "Before considering an investment, it can be useful to understand your essential expenses, debts, savings, time horizon and ability to tolerate losses. A decision that is suitable for one person may be inappropriate for someone in a different financial situation.",
    practice: "Write three financial learning or planning goals: one short-term, one medium-term and one long-term. For each, identify your current starting point and one educational or practical step. Focus on understanding your situation rather than choosing an investment.",
    reflection: [
      "What does financial freedom mean in your circumstances?",
      "Which financial topic do you need to understand better?",
      "What is one realistic step toward greater financial stability?"
    ],
    takeaway: "Building wealth begins with understanding your circumstances, learning the fundamentals and respecting financial risk."
  },
  {
    day: 28,
    week: 4,
    title: "Your Future, Your Decisions",
    focus: "Creating your personal 90-day growth blueprint",
    concept: "Lasting development involves connecting self-understanding with intentional action. During this program, you have explored your thoughts, emotions, habits, mindset, values, direction and relationship with money. The next step is deciding which insights deserve attention in your everyday life.",
    science: "Self-regulation research examines how people monitor their behavior, compare progress with goals and adjust their actions over time. Goal monitoring and feedback can support progress, but effective plans also need flexibility when circumstances change.",
    realLife: "You may finish this program with new insights about your habits, values and financial behavior. Those insights become more useful when you turn them into a small number of realistic actions that you can review and adjust.",
    practice: "Create your personal 90-day blueprint. Choose four goals: 1. One self-awareness goal. 2. One mindset or habit goal. 3. One direction or personal development goal. 4. One financial education goal. For each, define your reason, first action, a way to track progress and a weekly review time. Finally, choose one action you will take tomorrow.",
    reflection: [
      "What is the most important thing you have learned about yourself?",
      "Which pattern or belief would you most like to change over the next 90 days?",
      "What kind of person do you want your everyday decisions to reflect?",
      "What is the first action you will take tomorrow?"
    ],
    takeaway: "You do not need to have your entire future figured out. You need a meaningful direction, a realistic next step and the willingness to keep learning."
  }
];
