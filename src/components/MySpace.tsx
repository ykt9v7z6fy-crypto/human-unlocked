"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { ManageSubscriptionButton } from "@/components/ManageSubscriptionButton";
import { DailyCheckIn } from "@/components/DailyCheckIn";
import { WeeklyReview } from "@/components/WeeklyReview";
import { PersonalInsights } from "@/components/PersonalInsights";
import { DataExport } from "@/components/DataExport";
import { DataImport } from "@/components/DataImport";
import { LogoutButton } from "@/components/LogoutButton";
import { saveUserData, loadUserData } from "@/lib/userData";
import Link from "next/link";
type Profile = {
  name: string;
  goal: string;
  startDate: string;
  goalProgress: number;
  goalStartDate: string;
  goalTargetDate: string;
};

const defaultProfile: Profile = {
  name: "",
  goal: "",
  startDate: "",
  goalProgress: 0,
  goalStartDate: "",
goalTargetDate: "",
};

export function MySpace() {
 
  const router = useRouter();
  const [deletingAccount, setDeletingAccount] = useState(false);
  const [deleteMessage, setDeleteMessage] = useState("");

  const [profile, setProfile] = useState<Profile>(defaultProfile);
  
  const [loaded, setLoaded] = useState(false);
  const [profileCloudLoaded, setProfileCloudLoaded] = useState(false);
  const [practiceCount, setPracticeCount] = useState(0);
const [reflectionCount, setReflectionCount] = useState(0);
const [journeyDays, setJourneyDays] = useState(0);
const [goalDaysLeft, setGoalDaysLeft] = useState<number | null>(null);
const [assessmentCompleted, setAssessmentCompleted] = useState(false);
const [learningGoals, setLearningGoals] = useState<string[]>([]);
const [goalStatuses, setGoalStatuses] = useState<Record<string, string>>({});
const [journeyMilestoneDates, setJourneyMilestoneDates] =
  useState<Record<string, string>>({});
  const [weeklyReviews, setWeeklyReviews] = useState<
  Record<string, {
    realization: string;
    achievement: string;
    challenge: string;
    improvement: string;
    intention: string;
  }>
>({});
  const [milestoneDatesLoaded, setMilestoneDatesLoaded] =
  useState(false);
const completedGoals = learningGoals.filter(
  (goal) => goalStatuses[goal] === "Completed"
).length;

const inProgressGoals = learningGoals.filter(
  (goal) => goalStatuses[goal] === "In progress"
).length;

const totalGoals = learningGoals.length;

const goalProgressPercentage =
  totalGoals === 0
    ? 0
    : Math.round((completedGoals / totalGoals) * 100);
    const journeyMilestones = [
  {
    title: "Your journey began",
    description: "You started your personal growth journey.",
    completed: !!profile.startDate,
  },
  {
    title: "Personal growth assessment",
    description: "You explored your personal growth profile.",
    completed: assessmentCompleted,
  },
  {
    title: "First practice completed",
    description: "You started putting knowledge into action.",
    completed: practiceCount > 0,
  },
  {
    title: "First reflection written",
    description: "You took time to reflect on yourself.",
    completed: reflectionCount > 0,
  },
  {
    title: "First learning goal achieved",
    description: "You completed one of your personal goals.",
    completed: completedGoals > 0,
  },
];
const milestoneHistory = [
  {
    key: "journey-started",
    title: "Your journey began",
    date: journeyMilestoneDates["journey-started"],
  },
  {
    key: "assessment-completed",
    title: "Personal growth assessment completed",
    date: journeyMilestoneDates["assessment-completed"],
  },
  {
    key: "first-practice",
    title: "First practice completed",
    date: journeyMilestoneDates["first-practice"],
  },
  {
    key: "first-reflection",
    title: "First reflection written",
    date: journeyMilestoneDates["first-reflection"],
  },
  {
    key: "first-goal",
    title: "First learning goal achieved",
    date: journeyMilestoneDates["first-goal"],
  },
].filter((item) => !!item.date);

const weeklyHistory = Object.entries(weeklyReviews)
  .filter(([, review]) =>
    Object.values(review).some(
      (answer) =>
        typeof answer === "string" && answer.trim().length > 0
    )
  )
  .map(([key, review]) => {
    const match = key.match(
      /human-unlocked-weekly-review-(\d{4})-(\d+)/
    );

    const year = match ? match[1] : "";
    const week = match ? match[2] : "";

    return {
      key,
      title: `Weekly Review — ${
        review.realization || review.achievement || "A week of growth"
      }`,
      date: match ? `${year}-W${week.padStart(2, "0")}` : "",
      dateLabel: match ? `Week ${week}, ${year}` : "Weekly review",
    };
  });

const growthHistory = [...milestoneHistory, ...weeklyHistory]
  .sort((a, b) => a.date.localeCompare(b.date));
useEffect(() => {
  if (!milestoneDatesLoaded) return;

  const today = new Date().toISOString().split("T")[0];

  const milestones = [
    {
      key: "journey-started",
      completed: !!profile.startDate,
      date: profile.startDate,
    },
    {
      key: "assessment-completed",
      completed: assessmentCompleted,
      date: today,
    },
    {
      key: "first-practice",
      completed: practiceCount > 0,
      date: today,
    },
    {
      key: "first-reflection",
      completed: reflectionCount > 0,
      date: today,
    },
    {
      key: "first-goal",
      completed: completedGoals > 0,
      date: today,
    },
  ];

  const updatedDates = { ...journeyMilestoneDates };
  let changed = false;

  milestones.forEach((milestone) => {
    if (milestone.completed && !updatedDates[milestone.key]) {
      updatedDates[milestone.key] = milestone.date;
      changed = true;
    }
  });

  if (changed) {
    setJourneyMilestoneDates(updatedDates);

    saveUserData(
      "human-unlocked-journey-milestone-dates",
      updatedDates
    ).catch((error) => {
      console.error("Could not save milestone dates:", error);
    });
  }
}, [
  milestoneDatesLoaded,
  journeyMilestoneDates,
  profile.startDate,
  assessmentCompleted,
  practiceCount,
  reflectionCount,
  completedGoals,
]);
useEffect(() => {
  async function loadLearningGoals() {
    try {
      const savedGoals = await loadUserData(
        "human-unlocked-learning-goals"
      );
const savedStatuses = await loadUserData(
  "human-unlocked-goal-statuses"
);
const savedMilestoneDates = await loadUserData(
  "human-unlocked-journey-milestone-dates"
);
const savedWeeklyReviews = await loadUserData(
  "human-unlocked-weekly-reviews"
);

if (savedWeeklyReviews && typeof savedWeeklyReviews === "object") {
  setWeeklyReviews(
    savedWeeklyReviews as Record<string, {
      realization: string;
      achievement: string;
      challenge: string;
      improvement: string;
      intention: string;
    }>
  );
}
if (
  savedMilestoneDates &&
  typeof savedMilestoneDates === "object"
) {
  setJourneyMilestoneDates(
    savedMilestoneDates as Record<string, string>
  );
}
if (savedStatuses && typeof savedStatuses === "object") {
  setGoalStatuses(savedStatuses as Record<string, string>);
}
      if (Array.isArray(savedGoals)) {
        setLearningGoals(savedGoals);
      }
    } catch (error) {
      console.error("Could not load learning goals:", error);
    }
    finally {
  setMilestoneDatesLoaded(true);
}
  }

  loadLearningGoals();
}, []);
useEffect(() => {
  async function loadCloudProfile() {
    try {
      const cloudProfile = await loadUserData("human-unlocked-profile");

      if (cloudProfile && typeof cloudProfile === "object") {
        const updatedProfile = {
          ...defaultProfile,
          ...(cloudProfile as Partial<Profile>),
        };

        setProfile(updatedProfile);

        localStorage.setItem(
          "human-unlocked-profile",
          JSON.stringify(updatedProfile)
        );
      }
    } catch (error) {
      console.error(
        "Could not load cloud profile:",
        error instanceof Error ? error.message : JSON.stringify(error)
      );
    } finally {
      setProfileCloudLoaded(true);
    }
  }

  loadCloudProfile();
}, []);
useEffect(() => {
  async function checkAssessment() {
    try {
      const assessment = await loadUserData(
        "human-unlocked-assessment"
      );

      setAssessmentCompleted(
        !!assessment && typeof assessment === "object"
      );
    } catch (error) {
      console.error("Could not check assessment:", error);
    }
  }

  checkAssessment();
}, []);
  useEffect(() => {
    if (!profileCloudLoaded) return;
    try {
      const saved = localStorage.getItem("human-unlocked-profile");

      if (saved) {
        setProfile({ ...defaultProfile, ...JSON.parse(saved) });
      } else {
        const today = new Date().toISOString().split("T")[0];

        setProfile({
          ...defaultProfile,
          startDate: today,
        });
      }
    } catch {
      setProfile({
        ...defaultProfile,
        startDate: new Date().toISOString().split("T")[0],
      });
    }
const slugs = [
  "insight-and-change",
  "money-as-a-mirror",
  "potential-is-a-practice",
];

const practices = slugs.filter(
  (slug) =>
    localStorage.getItem(`human-unlocked-practice-${slug}`) ===
    "completed"
);

setPracticeCount(practices.length);

const reflections = slugs.reduce((total, slug) => {
  try {
    const saved = localStorage.getItem(
      `human-unlocked-reflection-${slug}`
    );

    const answers = saved ? JSON.parse(saved) : [];

    return (
      total +
      answers.filter(
        (answer: string) => answer.trim().length > 0
      ).length
    );
  } catch {
    return total;
  }
}, 0);

setReflectionCount(reflections);
setLoaded(true);
}, [profileCloudLoaded]);

useEffect(() => {
  if (!loaded || !profile.startDate) return;

  const start = new Date(`${profile.startDate}T00:00:00`);
  const today = new Date();

  today.setHours(0, 0, 0, 0);

  const difference = Math.floor(
    (today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );

  setJourneyDays(Math.max(0, difference) + 1);
}, [loaded, profile.startDate]);
useEffect(() => {
  if (!profile.goalTargetDate) {
    setGoalDaysLeft(null);
    return;
  }

  const target = new Date(`${profile.goalTargetDate}T00:00:00`);
  const today = new Date();

  today.setHours(0, 0, 0, 0);

  const difference = Math.ceil(
    (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  setGoalDaysLeft(difference);
}, [profile.goalTargetDate]);

function updateProfile(field: keyof Profile, value: string) {
  const updated = {
    ...profile,
    [field]: field === "goalProgress" ? Number(value) : value,
  };

  setProfile(updated);

  localStorage.setItem(
    "human-unlocked-profile",
    JSON.stringify(updated)
  );

  saveUserData("human-unlocked-profile", updated).catch((error) => {
    console.error("Could not save cloud profile:", error);
  });
}
async function toggleLearningGoal(goal: string) {
  const updatedGoals = learningGoals.includes(goal)
    ? learningGoals.filter((item) => item !== goal)
    : [...learningGoals, goal];

  setLearningGoals(updatedGoals);

  try {
    await saveUserData(
      "human-unlocked-learning-goals",
      updatedGoals
    );
  } catch (error) {
    console.error("Could not save learning goals:", error);
  }
}
async function updateGoalStatus(goal: string, status: string) {
  const updatedStatuses = {
    ...goalStatuses,
    [goal]: status,
  };

  setGoalStatuses(updatedStatuses);

  try {
    await saveUserData(
      "human-unlocked-goal-statuses",
      updatedStatuses
    );
  } catch (error) {
    console.error("Could not save goal status:", error);
  }
}
async function deleteAccount() {
  const confirmed = window.confirm(
    "Are you sure you want to permanently delete your account and personal data? This action cannot be undone."
  );

  if (!confirmed) return;

  setDeletingAccount(true);
  setDeleteMessage("");

  try {
    const { data: { session } } = await supabase.auth.getSession();

    if (!session) {
      throw new Error("You must be signed in.");
    }

    const response = await fetch("/api/delete-account", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Could not delete account.");
    }

    await supabase.auth.signOut();
    router.replace("/login");
  } catch (error) {
    setDeleteMessage(
      error instanceof Error ? error.message : "Something went wrong."
    );
    setDeletingAccount(false);
  }
}
  if (!loaded) return null;

  return (
    <section className="mt-20 max-w-3xl">
    <div className="mb-16">
  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-beige-deep">
    Your personal dashboard
  </p>

  <h2 className="mt-5 font-serif text-4xl sm:text-5xl">
    Hello{profile.name ? `, ${profile.name}` : " there"}.
  </h2>

  <p className="mt-4 max-w-xl leading-relaxed text-ink-soft">
    Every meaningful change begins with a decision to understand yourself.
    This is your space to make that decision count.
  </p>
    <div className="mt-8">
    <LogoutButton />
  </div>
  <div className="mt-6">
  <p className="text-sm text-ink-soft">
    Manage your Premium membership and billing details.
  </p>
  <ManageSubscriptionButton />
</div>
<div className="mt-12 grid grid-cols-2 gap-8 border-y border-line py-8">
  <div>
    <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
      Practices completed
    </p>
    <p className="mt-3 font-serif text-4xl">
      {["insight-and-change", "money-as-a-mirror", "potential-is-a-practice"]
        .filter(
          (slug) =>
            localStorage.getItem(`human-unlocked-practice-${slug}`) ===
            "completed"
        ).length}
    </p>
  </div>

  <div>
    <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
      Reflections written
    </p>
    <p className="mt-3 font-serif text-4xl">
  {reflectionCount}
</p>
  </div>
</div>
  {profile.goal && (
    <div className="mt-8 border-l border-ink pl-5">
      <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
        Your intention
      </p>
      <p className="mt-3 font-serif text-xl">{profile.goal}</p>
    </div>
  )}
</div>
<div className="mt-12 border-y border-line py-8">
  <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
    Goal tracker
  </p>

  <h3 className="mt-4 font-serif text-3xl">
    Your personal progress
  </h3>
  <div className="mt-8 grid gap-6 sm:grid-cols-2">
  <div>
    <label className="text-[10px] uppercase tracking-[0.2em] text-muted">
      Goal start date
    </label>
    <input
      type="date"
      value={profile.goalStartDate}
      onChange={(event) =>
        updateProfile("goalStartDate", event.target.value)
      }
      className="mt-3 w-full border-b border-line bg-transparent py-3 text-sm outline-none"
    />
  </div>

  <div>
    <label className="text-[10px] uppercase tracking-[0.2em] text-muted">
      Target date
    </label>
    <input
      type="date"
      value={profile.goalTargetDate}
      min={profile.goalStartDate || undefined}
      onChange={(event) =>
        updateProfile("goalTargetDate", event.target.value)
      }
      className="mt-3 w-full border-b border-line bg-transparent py-3 text-sm outline-none"
    />
  </div>
</div>

  <p className="mt-4 text-sm text-ink-soft">
    {profile.goal || "Set a personal goal to begin your journey."}
  </p>
{goalDaysLeft !== null && (
  <div className="mt-8">
    <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
      Goal countdown
    </p>

    <p className="mt-3 font-serif text-4xl">
      {goalDaysLeft > 0
        ? `${goalDaysLeft} days left`
        : goalDaysLeft === 0
          ? "Your target day is today"
          : `${Math.abs(goalDaysLeft)} days past your target`}
    </p>
  </div>
)}
  <div className="mt-8">
    <div className="flex justify-between text-xs">
      <span>Progress</span>
      <span>{profile.goalProgress}%</span>
    </div>

    <div className="mt-3 h-1 w-full bg-line">
      <div
        className="h-1 bg-ink transition-all"
        style={{ width: `${profile.goalProgress}%` }}
      />
    </div>

    <input
      type="range"
      min="0"
      max="100"
      value={profile.goalProgress}
      onChange={(event) =>
        updateProfile("goalProgress", event.target.valueAsNumber.toString())
      }
      className="mt-6 w-full"
    />
  </div>
</div>
<div className="my-12 border-y border-line py-10">
  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-beige-deep">
    Personal growth assessment
  </p>

  <h2 className="mt-5 font-serif text-3xl sm:text-4xl">
    Understand your growth.
  </h2>

  <p className="mt-4 max-w-xl text-sm leading-7 text-ink-soft">
    Your personal growth profile helps you understand where you are
    today and discover the areas you can develop further.
  </p>

  {assessmentCompleted ? (
    <div className="mt-8 flex flex-wrap gap-4">
      <Link
        href="/assessment/results"
        className="border border-ink px-6 py-4 text-xs uppercase tracking-[0.15em] transition hover:bg-ink hover:text-white"
      >
        View your results
      </Link>

      <Link
        href="/assessment"
        className="px-6 py-4 text-xs uppercase tracking-[0.15em] text-muted transition hover:text-ink"
      >
        Retake assessment
      </Link>
    </div>
  ) : (
    <Link
      href="/assessment"
      className="mt-8 inline-block border border-ink px-6 py-4 text-xs uppercase tracking-[0.15em] transition hover:bg-ink hover:text-white"
    >
      Start your assessment
    </Link>
  )}
</div>
<div className="my-12 border-y border-line py-10">
  <p className="text-[11px] uppercase tracking-[0.22em] text-beige-deep">
    Your growth overview
  </p>

  <h2 className="mt-5 font-serif text-3xl sm:text-4xl">
    Every step counts.
  </h2>

  <div className="mt-8 grid grid-cols-3 gap-4">
    <div>
      <p className="font-serif text-3xl">{totalGoals}</p>
      <p className="mt-2 text-xs text-muted">Selected</p>
    </div>

    <div>
      <p className="font-serif text-3xl">{inProgressGoals}</p>
      <p className="mt-2 text-xs text-muted">In progress</p>
    </div>

    <div>
      <p className="font-serif text-3xl">{completedGoals}</p>
      <p className="mt-2 text-xs text-muted">Completed</p>
    </div>
  </div>

  <div className="mt-8">
    <div className="flex justify-between text-xs">
      <span>Overall goal progress</span>
      <span>{goalProgressPercentage}%</span>
    </div>

    <div className="mt-3 h-1 w-full bg-line">
      <div
        className="h-1 bg-ink transition-all duration-500"
        style={{ width: `${goalProgressPercentage}%` }}
      />
    </div>
  </div>
</div>
<div className="my-12 border-b border-line pb-12">
  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-beige-deep">
    Your personal development
  </p>

  <h2 className="mt-5 font-serif text-3xl sm:text-4xl">
    Your Learning Goals.
  </h2>

  <p className="mt-4 max-w-xl text-sm leading-7 text-ink-soft">
    Choose the areas you want to focus on. Your selected goals
    will be saved to your personal account.
  </p>

  <div className="mt-8 space-y-4">
  {[
    "Understand myself better",
    "Build confidence and a stronger mindset",
    "Discover my direction and purpose",
    "Develop discipline and consistency",
    "Improve my relationship with money",
    "Unlock my personal potential",
  ].map((goal) => {
    const selected = learningGoals.includes(goal);
    const status = goalStatuses[goal] || "Not started";

    return (
      <div key={goal} className="border border-line p-5">
        <button
          type="button"
          onClick={() => toggleLearningGoal(goal)}
          className={`flex w-full items-center justify-between text-left text-sm ${
            selected ? "font-medium text-ink" : "text-ink-soft"
          }`}
        >
          <span>{goal}</span>
          <span>{selected ? "✓ Selected" : "+ Add goal"}</span>
        </button>

        {selected && (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <label className="text-xs uppercase tracking-[0.12em] text-muted">
              Progress
            </label>

            <select
              value={status}
              onChange={(event) =>
                updateGoalStatus(goal, event.target.value)
              }
              className="border border-line bg-transparent px-3 py-2 text-sm"
            >
              <option value="Not started">Not started</option>
              <option value="In progress">In progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        )}
      </div>
    );
  })}
</div>
</div>
      <div className="border-y border-line py-10">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-beige-deep">
          Your identity
        </p>

        <h2 className="mt-5 font-serif text-3xl sm:text-4xl">
          Begin with yourself.
        </h2>

        <div className="mt-10 space-y-8">
          <div>
            <label
              htmlFor="profile-name"
              className="block text-[11px] font-medium uppercase tracking-[0.16em]"
            >
              What should we call you?
            </label>

            <input
              id="profile-name"
              type="text"
              value={profile.name}
              onChange={(event) =>
                updateProfile("name", event.target.value)
              }
              placeholder="Your name or nickname"
              className="mt-3 w-full border-b border-line bg-transparent py-4 text-lg outline-none transition focus:border-ink"
            />
          </div>

          <div>
            <label
              htmlFor="profile-goal"
              className="block text-[11px] font-medium uppercase tracking-[0.16em]"
            >
              What do you want to work towards?
            </label>

            <textarea
              id="profile-goal"
              value={profile.goal}
              onChange={(event) =>
                updateProfile("goal", event.target.value)
              }
              placeholder="Describe the person you want to become..."
              rows={4}
              className="mt-3 w-full resize-y border border-line bg-transparent p-4 text-sm leading-relaxed outline-none transition focus:border-ink"
            />
          </div>

          <div>
            <label
              htmlFor="profile-date"
              className="block text-[11px] font-medium uppercase tracking-[0.16em]"
            >
              Your journey began
            </label>

            <input
              id="profile-date"
              type="date"
              value={profile.startDate}
              onChange={(event) =>
                updateProfile("startDate", event.target.value)
              }
              className="mt-3 border-b border-line bg-transparent py-3 text-sm outline-none focus:border-ink"
            />
          </div>
        </div>
      </div>
<div className="mt-12 border-y border-line py-8">
  <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
    Your journey so far
  </p>
<div className="my-12 border-y border-line py-10">
  <p className="text-[11px] uppercase tracking-[0.22em] text-beige-deep">
    Your personal growth journey
  </p>

  <h2 className="mt-5 font-serif text-3xl sm:text-4xl">
    Look how far you have come.
  </h2>

  <div className="mt-10 space-y-8">
    {journeyMilestones.map((milestone, index) => (
      <div key={milestone.title} className="flex gap-5">
        <div className="flex flex-col items-center">
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs ${
              milestone.completed
                ? "border-ink bg-ink text-white"
                : "border-line text-muted"
            }`}
          >
            {milestone.completed ? "✓" : index + 1}
          </div>

          {index !== journeyMilestones.length - 1 && (
            <div className="mt-2 h-full min-h-8 w-px bg-line" />
          )}
        </div>

        <div className="pb-2">
          <p className="font-medium text-sm">
            {milestone.title}
          </p>

          <p className="mt-2 text-sm leading-6 text-ink-soft">
            {milestone.description}
          </p>

         <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-muted">
  {milestone.completed ? "Achieved" : "Not yet achieved"}
</p>

{milestone.completed && journeyMilestoneDates[
  [
    "journey-started",
    "assessment-completed",
    "first-practice",
    "first-reflection",
    "first-goal",
  ][index]
] && (
  <p className="mt-2 text-xs text-muted">
    {new Date(
      journeyMilestoneDates[
        [
          "journey-started",
          "assessment-completed",
          "first-practice",
          "first-reflection",
          "first-goal",
        ][index]
      ] + "T00:00:00"
    ).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })}
  </p>
)}
        </div>
      </div>
    ))}
  </div>
</div>
  <p className="mt-3 font-serif text-5xl">
    {journeyDays}
  </p>

  <p className="mt-2 text-sm text-ink-soft">
    {journeyDays === 1 ? "Day" : "Days"} of becoming more intentional.
  </p>
</div>
<div className="mt-12">
  <p className="text-[10px] uppercase tracking-[0.2em] text-beige-deep">
    Growth History
  </p>

  <h2 className="mt-4 font-serif text-3xl">
    Your growth, remembered.
  </h2>

  <p className="mt-3 text-sm leading-6 text-ink-soft">
    Every step forward is part of your story.
  </p>

  <div className="mt-8 space-y-5">
    {growthHistory.length > 0 ? (
      growthHistory.map((item) => (
        <div
          key={item.key}
          className="flex items-start justify-between gap-4 border-b border-line pb-5"
        >
          <p className="text-sm font-medium">
            {item.title}
          </p>

            <p className="shrink-0 text-xs text-muted">
  {new Date(item.date + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })}
</p>
       
        </div>
      ))
    ) : (
      <p className="text-sm text-muted">
        Your growth history will appear here as you make progress.
      </p>
    )}
  </div>
</div>
      <div className="mt-10">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
          A reminder
        </p>

        <p className="mt-4 font-serif text-2xl leading-relaxed">
          You do not have to become someone else. You have to understand
          yourself well enough to become who you want to be.
        </p>
      </div>

      <p className="mt-10 text-xs text-muted">
        Your personal information is saved in this browser on this device.
      </p>
      <DailyCheckIn />
      <WeeklyReview />
      <PersonalInsights />
      <DataExport />
      <DataImport />
            <div className="mt-16 border-t border-line pt-10">
        <h2 className="font-serif text-2xl">
          Delete your account
        </h2>

        <p className="mt-3 text-sm leading-6 text-ink-soft">
          Permanently delete your account and associated personal data.
          This action cannot be undone.
        </p>

        <button
          type="button"
          onClick={deleteAccount}
          disabled={deletingAccount}
          className="mt-6 border border-red-300 px-6 py-3 text-xs uppercase tracking-wider text-red-700 transition hover:bg-red-50 disabled:opacity-50"
        >
          {deletingAccount ? "Deleting account..." : "Delete my account"}
        </button>

        {deleteMessage && (
          <p className="mt-4 text-sm text-red-600">
            {deleteMessage}
          </p>
        )}
      </div>
    </section>
  );
}