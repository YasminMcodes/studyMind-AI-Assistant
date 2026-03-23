"use client";
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
function SparkleMark() {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="relative grid size-8 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-cyan-400">
        <span className="absolute inset-0 rounded-xl bg-white/10 blur-sm" />
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="relative h-4 w-4 text-white"
          fill="none"
        >
          <path
            d="M12 2l1.2 6.1L20 10l-6.8 1.9L12 22l-1.2-10.1L4 10l6.8-1.9L12 2Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        StudyMind AI
      </span>
    </span>
  );
}

function Icon({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={
        "grid size-10 place-items-center rounded-2xl bg-white/70 ring-1 ring-black/5 dark:bg-black/30 dark:ring-white/10 " +
        className
      }
    >
      {children}
    </span>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = React.useState<"light" | "dark">(() => {
    if (typeof window === "undefined") return "light";
    const stored = window.localStorage.getItem("studymindai.theme");
    const prefersDark =
      window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
    if (stored === "light" || stored === "dark") return stored;
    return prefersDark ? "dark" : "light";
  });

  React.useLayoutEffect(() => {
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    document.body?.classList.toggle("dark", isDark);
    window.localStorage.setItem("studymindai.theme", theme);
  }, [theme]);

  const toggle = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/60 text-zinc-700 transition hover:bg-white/80 dark:border-white/10 dark:bg-black/30 dark:text-zinc-200 dark:hover:bg-white/[0.06]"
    >
      {theme === "dark" ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
        >
          <path
            d="M12 18a6 6 0 0 0 0-12 6.002 6.002 0 0 0 0 12Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M12 2v2.2M12 19.8V22M22 12h-2.2M4.2 12H2M19.8 4.2l-1.55 1.55M5.75 18.25l-1.55 1.55M19.8 19.8l-1.55-1.55M5.75 5.75 4.2 4.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
        >
          <path
            d="M21 12.6A8.5 8.5 0 0 1 11.4 3a6.8 6.8 0 1 0 9.6 9.6Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}

function FadeIn({
  children,
  delay = 0,
  y = 10,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const features = [
    {
      title: "AI note summarization",
      description:
        "Paste your lecture notes and get clean, structured summaries with key takeaways and definitions.",
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 text-indigo-600 dark:text-indigo-300"
          fill="none"
        >
          <path
            d="M7 3h10a2 2 0 0 1 2 2v16l-7-3-7 3V5a2 2 0 0 1 2-2Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8.5h7M8.5 12h7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      title: "Quiz generation from content",
      description:
        "Turn your topics into practice questions (multiple choice, short answers, and more) that match your curriculum.",
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 text-fuchsia-600 dark:text-fuchsia-300"
          fill="none"
        >
          <path
            d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M9.1 9a3 3 0 1 1 4.8 2.4c-.8.6-1.4 1.1-1.4 2.2v.3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 17h.01"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      title: "Flashcards that help you retain",
      description:
        "Auto-create flashcards from your notes, then review them in bite-size sessions designed for long-term memory.",
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 text-emerald-600 dark:text-emerald-300"
          fill="none"
        >
          <path
            d="M4 19V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13l-4-2-4 2-4-2-4 2Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M8 9h8M8 12h6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      title: "Study planning that fits your timeline",
      description:
        "Get a realistic plan with milestones, deadlines, and what-to-review next—based on your course goals.",
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 text-cyan-600 dark:text-cyan-300"
          fill="none"
        >
          <path
            d="M8 2v4M16 2v4M3 10h18M5 6h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 14h.01M12 14h.01M16.5 14h.01M7.5 17h.01M12 17h.01"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      title: "Exam insights and next-focus guidance",
      description:
        "Identify weak topics, track progress, and get targeted recommendations to maximize your exam score.",
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 text-indigo-600 dark:text-indigo-300"
          fill="none"
        >
          <path
            d="M4 19V5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M4 19h17"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M7 15l4-4 3 3 6-7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 7V4h-3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Share your content",
      description:
        "Upload a PDF, paste lecture notes, or pick a topic. StudyMind AI gets the structure fast.",
    },
    {
      step: "2",
      title: "Get a study plan + practice",
      description:
        "We generate summaries, explanations, and quizzes based on your course goals and timeline.",
    },
    {
      step: "3",
      title: "Learn, test, improve",
      description:
        "Review flashcards, take adaptive quizzes, and track what to focus on next.",
    },
  ];

  const pricing = [
    {
      name: "Starter",
      price: "$12",
      period: "/month",
      blurb: "For personal study sessions.",
      cta: "Start studying",
      items: [
        "Daily study plan generator",
        "Unlimited flashcards",
        "Practice quizzes (basic)",
      ],
      featured: false,
    },
    {
      name: "Pro",
      price: "$29",
      period: "/month",
      blurb: "For serious learners and exam prep.",
      cta: "Go Pro",
      items: [
        "Adaptive quizzes + progress tracking",
        "Deep explanations with examples",
        "Priority study plan creation",
      ],
      featured: true,
    },
    {
      name: "Team",
      price: "$59",
      period: "/month",
      blurb: "For study groups and tutors.",
      cta: "Contact sales",
      items: [
        "Shared study plans",
        "Team analytics and reporting",
        "Tutor-mode explanations",
      ],
      featured: false,
    },
  ];

  const testimonials = [
    {
      name: "Maya R.",
      role: "Biology student",
      quote:
        "StudyMind AI helped me stop re-reading chapters and start mastering concepts. The quizzes felt like my professor—just clearer.",
    },
    {
      name: "Jordan K.",
      role: "CS grad candidate",
      quote:
        "I used it for an exam sprint. The plan was realistic, and the practice questions targeted exactly what I kept missing.",
    },
    {
      name: "Aisha S.",
      role: "Private tutor",
      quote:
        "The flashcards and step-by-step explanations save me hours. My students actually understand the “why,” not just the “what.”",
    },
  ];

  const faqs = [
    {
      q: "Can I use StudyMind AI for any subject?",
      a: "Yes. From biology to math to language learning—StudyMind AI works best when you provide your notes, prompts, or course topics.",
    },
    {
      q: "Does it replace my study routine?",
      a: "It improves it. StudyMind AI generates plans, explanations, and practice so you spend less time organizing and more time learning.",
    },
    {
      q: "How does the adaptive quiz feature work?",
      a: "We focus future questions on concepts you struggle with by using your quiz results to adjust difficulty and repetition.",
    },
    {
      q: "Is my content secure?",
      a: "We design StudyMind AI to protect user data and keep your learning sessions private. (Add your own policy link here.)",
    },
    {
      q: "Do you offer a free trial?",
      a: "Typically yes. Update this section once you decide your trial terms and signup flow.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-black dark:text-zinc-50">
      <style>{`
        details[open] summary .faqChevron {
          transform: rotate(180deg);
        }
      `}</style>

      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-black/40">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-6 py-4">
          <a href="#main" className="group inline-flex items-center gap-2">
            <SparkleMark />
          </a>
          <nav aria-label="Primary navigation" className="hidden items-center gap-8 text-sm md:flex">
            <a
              className="text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
              href="#features"
            >
              Features
            </a>
            <a
              className="text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
              href="#how-it-works"
            >
              How it works
            </a>
            <a
              className="text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
              href="#pricing"
            >
              Pricing
            </a>
            <a
              className="text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
              href="#faq"
            >
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a
              href="#demo"
              className="hidden rounded-full border border-black/10 px-4 py-2 text-sm text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/10 dark:text-zinc-200 dark:hover:bg-white/[0.06] sm:inline-flex"
            >
              View demo
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-white"
            >
              Get started
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(75%_60%_at_50%_0%,rgba(99,102,241,0.22),transparent_60%),radial-gradient(60%_55%_at_15%_40%,rgba(236,72,153,0.16),transparent_58%),radial-gradient(65%_65%_at_85%_45%,rgba(34,211,238,0.14),transparent_60%)]" />
          <div className="mx-auto w-full max-w-7xl px-6 pb-12 pt-14 sm:pb-16 sm:pt-20">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div className="text-center lg:text-left">
                <FadeIn delay={0.05}>
                  <p className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-4 py-2 text-sm text-zinc-700 backdrop-blur dark:border-white/10 dark:bg-black/30 dark:text-zinc-200">
                    <span className="grid size-6 place-items-center rounded-lg bg-indigo-600 text-white">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5"
                        fill="none"
                      >
                        <path
                          d="M12 2l1.2 6.1L20 10l-6.8 1.9L12 22l-1.2-10.1L4 10l6.8-1.9L12 2Z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    Study smarter in minutes, not hours
                  </p>
                </FadeIn>

                <FadeIn delay={0.12}>
                  <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
                    Meet{" "}
                    <span className="bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-cyan-500 bg-clip-text text-transparent">
                      StudyMind AI
                    </span>
                    — your adaptive study partner.
                  </h1>
                </FadeIn>

                <FadeIn delay={0.19}>
                  <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-zinc-600 dark:text-zinc-300 lg:mx-0">
                    Convert notes into explanations, flashcards, and practice
                    quizzes. Built for fast understanding and confident exam
                    performance.
                  </p>
                </FadeIn>

                <FadeIn delay={0.26}>
                  <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
                    <a
                      href="#pricing"
                      className="inline-flex h-12 w-full items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-medium text-white transition hover:bg-zinc-800 sm:w-auto dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-white"
                    >
                      Start free trial
                    </a>
                    <a
                      href="#demo"
                      className="inline-flex h-12 w-full items-center justify-center rounded-full border border-black/10 bg-white/60 px-6 text-sm font-medium text-zinc-900 transition hover:bg-white sm:w-auto dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-50 dark:hover:bg-white/[0.08]"
                    >
                      Watch how it works
                    </a>
                  </div>
                </FadeIn>

                <FadeIn delay={0.33}>
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-zinc-600 dark:text-zinc-300 lg:justify-start">
                  <div className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/60 px-4 py-2 backdrop-blur dark:border-white/10 dark:bg-black/20">
                    <span className="grid size-7 place-items-center rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                      >
                        <path
                          d="M20 6 9 17l-5-5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    Adaptive quizzes
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/60 px-4 py-2 backdrop-blur dark:border-white/10 dark:bg-black/20">
                    <span className="grid size-7 place-items-center rounded-lg bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                      >
                        <path
                          d="M12 2v20M2 12h20"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                    Flashcards in seconds
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/60 px-4 py-2 backdrop-blur dark:border-white/10 dark:bg-black/20">
                    <span className="grid size-7 place-items-center rounded-lg bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-300">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                      >
                        <path
                          d="M12 17.5s-7-4.4-7-10A4 4 0 0 1 9 3.5c1 .1 1.8.6 3 1.7 1.2-1.1 2-1.6 3-1.7a4 4 0 0 1 4 4c0 5.6-7 10-7 10Z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    Clear explanations
                  </div>
                  </div>
                </FadeIn>
              </div>

              <div id="demo" className="relative">
                <div
                  className="absolute -right-6 -top-6 hidden size-24 rounded-full bg-gradient-to-br from-indigo-500/25 via-fuchsia-500/20 to-cyan-400/20 blur-xl lg:block"
                  aria-hidden="true"
                />
                <FadeIn delay={0.14}>
                  <div className="rounded-3xl border border-black/5 bg-white/70 p-1 shadow-[0_20px_70px_rgba(0,0,0,0.06)] backdrop-blur dark:border-white/10 dark:bg-black/30">
                    <div className="rounded-[2rem] bg-white p-6 dark:bg-black">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="grid size-10 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-cyan-400 text-white">
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            className="h-5 w-5"
                            fill="none"
                          >
                            <path
                              d="M12 2l1.2 6.1L20 10l-6.8 1.9L12 22l-1.2-10.1L4 10l6.8-1.9L12 2Z"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                            Demo: Adaptive study mode
                          </p>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            Today: 20 minutes • Chemistry
                          </p>
                        </div>
                      </div>
                      <div className="hidden gap-2 sm:flex">
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                        <span className="h-2.5 w-2.5 rounded-full bg-indigo-500/70" />
                        <span className="h-2.5 w-2.5 rounded-full bg-fuchsia-500/70" />
                      </div>
                    </div>

                    <div className="mt-5 grid gap-4 lg:grid-cols-[180px_1fr]">
                      <div className="rounded-2xl border border-black/5 bg-zinc-50 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                        <p className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
                          Subjects
                        </p>
                        <div className="mt-3 flex flex-col gap-2">
                          {["Chemistry", "Biology", "Math"].map((s, idx) => (
                            <div
                              key={s}
                              className={
                                "rounded-xl px-3 py-2 text-xs transition " +
                                (idx === 0
                                  ? "bg-indigo-600 text-white"
                                  : "bg-transparent text-zinc-700 hover:bg-black/5 dark:text-zinc-200 dark:hover:bg-white/[0.05]")
                              }
                            >
                              {s}
                            </div>
                          ))}
                        </div>
                        <div className="mt-3 rounded-xl bg-white/80 px-3 py-2 ring-1 ring-black/5 dark:bg-black/[0.25] dark:ring-white/10">
                          <p className="text-[11px] font-medium text-zinc-600 dark:text-zinc-300">
                            Focus this week
                          </p>
                          <p className="mt-1 text-xs font-semibold text-zinc-900 dark:text-zinc-50">
                            Reaction rates
                          </p>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-black/5 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
                        <div className="flex items-center justify-between gap-4">
                          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                            StudyMind AI Assistant
                          </p>
                          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                            <span className="h-2 w-2 rounded-full bg-emerald-500" />
                            Ready
                          </span>
                        </div>

                        <div className="mt-3 space-y-3">
                          <div className="rounded-2xl bg-zinc-50 px-3 py-2 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
                            <p className="text-[12px] text-zinc-500 dark:text-zinc-400">
                              You asked
                            </p>
                            <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-50">
                              “Explain reaction rate using collision theory.”
                            </p>
                          </div>

                          <div className="rounded-2xl bg-gradient-to-br from-indigo-600/10 via-fuchsia-600/10 to-cyan-500/10 px-3 py-2 ring-1 ring-black/5 dark:ring-white/10">
                            <p className="text-[12px] font-medium text-indigo-700 dark:text-indigo-300">
                              StudyMind AI
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
                              Reaction rate depends on how often particles
                              collide and how many collisions have enough energy.
                              Increase temperature or concentration to boost the
                              number of effective collisions.
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-2 pt-1">
                            {["Make it simpler", "Give an example", "Quiz me"].map(
                              (t) => (
                                <button
                                  key={t}
                                  type="button"
                                  className="rounded-full bg-white px-3 py-1 text-xs font-medium text-zinc-800 transition hover:bg-zinc-50 ring-1 ring-black/5 dark:bg-black/[0.25] dark:text-zinc-100 dark:hover:bg-black/[0.35] dark:ring-white/10"
                                >
                                  {t}
                                </button>
                              )
                            )}
                          </div>
                        </div>

                        <div className="mt-4 rounded-2xl bg-zinc-50 p-3 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
                          <p className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
                            Next up
                          </p>
                          <div className="mt-2 grid gap-2 sm:grid-cols-2">
                            <div className="rounded-xl bg-white px-3 py-2 ring-1 ring-black/5 dark:bg-black/[0.25] dark:ring-white/10">
                              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                                Flashcard
                              </p>
                              <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-50">
                                Effective collisions
                              </p>
                            </div>
                            <div className="rounded-xl bg-white px-3 py-2 ring-1 ring-black/5 dark:bg-black/[0.25] dark:ring-white/10">
                              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                                Quiz
                              </p>
                              <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-50">
                                5 questions
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                      Tip: swap the subject and prompt in your real app to match your users.
                    </p>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        <section
          id="dashboard"
          className="mx-auto w-full max-w-7xl px-6 pb-14 pt-2"
        >
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Mock dashboard preview
              </h2>
              <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-300">
                Uploaded notes in, AI summary out, then flashcards for focused
                practice.
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
              <span className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-4 py-2 backdrop-blur dark:border-white/10 dark:bg-black/30">
                <span className="grid size-6 place-items-center rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                  >
                    <path
                      d="M20 6 9 17l-5-5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                Auto-generated: Yes
              </span>
            </div>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-[280px_1fr_260px]">
            <FadeIn delay={0.06}>
              <article className="rounded-3xl border border-black/5 bg-white/70 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.03)] backdrop-blur transition hover:-translate-y-0.5 hover:shadow-[0_30px_90px_rgba(99,102,241,0.18)] dark:border-white/10 dark:bg-black/30">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
                    Uploaded notes
                  </p>
                  <h3 className="mt-2 text-base font-semibold tracking-tight">
                    Your study materials
                  </h3>
                </div>
                <div className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500/15 via-fuchsia-500/15 to-cyan-500/15 ring-1 ring-black/5 dark:ring-white/10">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 text-indigo-600 dark:text-indigo-300"
                    fill="none"
                  >
                    <path
                      d="M4 19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-5l-2-2H6a2 2 0 0 0-2 2v14Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 15h6M9 12h6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {[
                  { name: "Bio Lecture Notes", meta: "PDF • 12 pages" },
                  { name: "Chem Review Sheet", meta: "Doc • 8 sections" },
                  { name: "Math Problem Set", meta: "Slides • 25 items" },
                ].map((n) => (
                  <div
                    key={n.name}
                    className="flex items-center justify-between gap-3 rounded-2xl bg-zinc-50 px-3 py-2 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                        {n.name}
                      </p>
                      <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                        {n.meta}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-indigo-500/15 px-3 py-1 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
                      Ready
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-black/10 bg-white/70 px-4 py-2 text-sm font-medium text-zinc-900 transition hover:bg-white dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-50 dark:hover:bg-white/[0.08]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                >
                  <path
                    d="M12 5v14M5 12h14"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
                Upload more notes
              </button>
              </article>
            </FadeIn>

            <FadeIn delay={0.12}>
              <article className="rounded-3xl border border-black/5 bg-white/70 p-5 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-[0_30px_90px_rgba(99,102,241,0.18)] dark:border-white/10 dark:bg-black/30">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-widest text-fuchsia-700 dark:text-fuchsia-300">
                    AI summary output
                  </p>
                  <h3 className="mt-2 text-base font-semibold tracking-tight">
                    Key takeaways
                  </h3>
                </div>
                <div className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-fuchsia-500/15 via-indigo-500/15 to-cyan-500/15 ring-1 ring-black/5 dark:ring-white/10">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 text-fuchsia-600 dark:text-fuchsia-300"
                    fill="none"
                  >
                    <path
                      d="M4 4h16v12H5.5L4 17.5V4Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M7 8h10M7 11h7"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-2xl bg-gradient-to-br from-indigo-600/10 via-fuchsia-600/10 to-cyan-500/10 p-4 ring-1 ring-black/5 dark:ring-white/10">
                  <p className="text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
                    Summary
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-200">
                    <li className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-600" />
                      Concepts build in layers: definitions first, then
                      mechanisms.
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-fuchsia-600" />
                      Focus on “why” before memorizing “what”.
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-500" />
                      Practice gaps show up fastest in short recall
                      questions.
                    </li>
                  </ul>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-zinc-50 p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
                    <p className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
                      Suggested next step
                    </p>
                    <p className="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                      10-question quiz set
                    </p>
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                      Target your weakest section.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-zinc-50 p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
                    <p className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
                      Confidence
                    </p>
                    <p className="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                      High coverage
                    </p>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                      <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-indigo-600 to-fuchsia-600" />
                    </div>
                  </div>
                </div>
              </div>
              </article>
            </FadeIn>

            <FadeIn delay={0.24}>
              <article className="rounded-3xl border border-black/5 bg-white/70 p-5 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-[0_30px_90px_rgba(99,102,241,0.18)] dark:border-white/10 dark:bg-black/30">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
                    Flashcards
                  </p>
                  <h3 className="mt-2 text-base font-semibold tracking-tight">
                    Generated deck
                  </h3>
                </div>
                <div className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500/15 via-indigo-500/15 to-cyan-500/15 ring-1 ring-black/5 dark:ring-white/10">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 text-emerald-600 dark:text-emerald-300"
                    fill="none"
                  >
                    <path
                      d="M7 8h10M7 12h7M7 16h10"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <path
                      d="M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  {
                    q: "What drives reaction rate?",
                    a: "How often particles collide with enough energy (temperature and concentration affect both).",
                  },
                  {
                    q: "Why do practice quizzes help?",
                    a: "Short recall reveals what you truly remember, then guides what to review next.",
                  },
                ].map((c, idx) => (
                  <div
                    key={c.q}
                    className="rounded-2xl bg-zinc-50 p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10"
                  >
                    <div className="flex items-center gap-2">
                      <span className="grid size-7 place-items-center rounded-xl bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
                        <span className="text-xs font-semibold">{idx + 1}</span>
                      </span>
                      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                        {c.q}
                      </p>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
                      {c.a}
                    </p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="mt-5 inline-flex w-full items-center justify-center rounded-2xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-white"
              >
                Review this deck
              </button>
              </article>
            </FadeIn>
          </div>
        </section>

        <section id="features" className="mx-auto w-full max-w-7xl px-6 pb-14 pt-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Everything you need to study smarter
              </h2>
              <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-300">
                A clean workflow from content to understanding to confident practice.
              </p>
            </div>
            <a
              href="#how-it-works"
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-zinc-900 ring-1 ring-black/5 transition hover:bg-white dark:bg-black/30 dark:text-zinc-50 dark:ring-white/10"
            >
              See the flow
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
              >
                <path
                  d="M5 12h12M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, idx) => (
              <FadeIn key={f.title} delay={0.12 + idx * 0.06}>
                <article className="group rounded-3xl border border-black/5 bg-white/70 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.03)] backdrop-blur transition hover:-translate-y-0.5 hover:shadow-[0_30px_90px_rgba(99,102,241,0.18)] dark:border-white/10 dark:bg-black/30">
                  <div className="flex items-start gap-4">
                    <Icon>
                      <div className="grid place-items-center">{f.icon}</div>
                    </Icon>
                    <div>
                      <h3 className="text-base font-semibold tracking-tight">
                        {f.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {f.description}
                      </p>
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="mx-auto w-full max-w-7xl px-6 pb-14 pt-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                How it works
              </h2>
              <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-300">
                StudyMind AI turns your learning materials into a guided practice loop.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {howItWorks.map((s, idx) => (
              <FadeIn key={s.step} delay={0.12 + idx * 0.07}>
                <div className="relative overflow-hidden rounded-3xl border border-black/5 bg-white/70 p-6 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-[0_30px_90px_rgba(0,0,0,0.07)] dark:border-white/10 dark:bg-black/30">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold tracking-widest text-indigo-700 dark:text-indigo-300">
                        STEP {s.step}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold tracking-tight">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {s.description}
                      </p>
                    </div>
                    <div className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500/15 via-fuchsia-500/15 to-cyan-500/15 ring-1 ring-black/5 dark:ring-white/10">
                      <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                        {s.step}
                      </span>
                    </div>
                  </div>
                  <div
                    className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-indigo-500/15 via-fuchsia-500/10 to-cyan-500/10 blur-xl"
                    aria-hidden="true"
                  />
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        <section
          className="mx-auto w-full max-w-7xl px-6 pb-14 pt-4"
          aria-label="Demo preview"
        >
          <div className="rounded-[2.5rem] border border-black/5 bg-gradient-to-br from-indigo-500/10 via-fuchsia-500/10 to-cyan-500/10 p-1 dark:border-white/10">
            <div className="rounded-[2rem] bg-white p-6 dark:bg-black/30">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    A study session that feels effortless
                  </h2>
                  <p className="mt-2 text-zinc-600 dark:text-zinc-300">
                    See how StudyMind AI turns one question into an explanation, flashcards,
                    and practice—all in one flow.
                  </p>
                </div>
                <a
                  href="#pricing"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-white"
                >
                  Get my plan
                </a>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {[
                  {
                    label: "Explain",
                    value: "Step-by-step clarity",
                    color:
                      "from-indigo-600/10 via-fuchsia-600/10 to-cyan-500/10",
                  },
                  {
                    label: "Practice",
                    value: "Adaptive quizzes",
                    color:
                      "from-emerald-500/10 via-indigo-600/10 to-cyan-500/10",
                  },
                  {
                    label: "Remember",
                    value: "Flashcards that stick",
                    color:
                      "from-fuchsia-500/10 via-indigo-600/10 to-emerald-500/10",
                  },
                ].map((x, idx) => (
                  <FadeIn key={x.label} delay={0.18 + idx * 0.08}>
                    <div className="rounded-3xl border border-black/5 bg-white/70 p-5 backdrop-blur transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-black/20">
                      <div
                        className={`rounded-2xl bg-gradient-to-br ${x.color} p-0.5`}
                      >
                        <div className="rounded-2xl bg-white p-4 dark:bg-black/40">
                          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                            {x.label}
                          </p>
                          <p className="mt-2 text-sm font-semibold tracking-tight">
                            {x.value}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                            Designed for speed and comprehension, not busywork.
                          </p>
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="mx-auto w-full max-w-7xl px-6 pb-14 pt-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Pricing that scales with your goals
              </h2>
              <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-300">
                Start small, upgrade when you want deeper adaptive practice.
              </p>
            </div>
            <div className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-300">
              <span className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-4 py-2 backdrop-blur dark:border-white/10 dark:bg-black/20">
                <span className="grid size-6 place-items-center rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                  >
                    <path
                      d="M20 6 9 17l-5-5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                Cancel anytime
              </span>
            </div>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {pricing.map((p, idx) => (
              <FadeIn key={p.name} delay={0.16 + idx * 0.08}>
                <article
                  className={
                    "relative rounded-3xl border bg-white/70 p-6 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-[0_30px_90px_rgba(0,0,0,0.08)] dark:bg-black/30 " +
                    (p.featured
                      ? "border-transparent bg-gradient-to-b from-indigo-600/10 via-fuchsia-600/10 to-cyan-500/10 ring-1 ring-indigo-600/20 dark:ring-indigo-300/20"
                      : "border-black/5 dark:border-white/10")
                  }
                >
                  {p.featured ? (
                    <div className="absolute -top-3 left-6">
                      <span className="inline-flex items-center rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold text-white shadow">
                        Most popular
                      </span>
                    </div>
                  ) : null}

                <h3 className="text-lg font-semibold tracking-tight">{p.name}</h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                  {p.blurb}
                </p>

                <div className="mt-5 flex items-end gap-2">
                  <div className="text-4xl font-semibold tracking-tight">
                    {p.price}
                  </div>
                  <div className="pb-1 text-sm text-zinc-600 dark:text-zinc-300">
                    {p.period}
                  </div>
                </div>

                <ul className="mt-6 space-y-3 text-sm">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-0.5 grid size-5 place-items-center rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          className="h-3.5 w-3.5"
                          fill="none"
                        >
                          <path
                            d="M20 6 9 17l-5-5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-zinc-700 dark:text-zinc-200">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#main"
                  className={
                    "mt-7 inline-flex h-12 w-full items-center justify-center rounded-full px-6 text-sm font-medium transition " +
                    (p.featured
                      ? "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-white"
                      : "border border-black/10 bg-white/60 text-zinc-900 hover:bg-white dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-50 dark:hover:bg-white/[0.08]")
                  }
                >
                  {p.cta}
                </a>

                <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                  Includes a guided setup flow.
                </p>
                </article>
              </FadeIn>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-6 pb-14 pt-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Loved by learners who want results
              </h2>
              <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-300">
                Real feedback from students and tutors using StudyMind AI.
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 text-amber-500"
                fill="none"
              >
                <path
                  d="M12 2l3 7 7 .6-5.3 4.6 1.7 7-6.4-3.9L5.3 21l1.7-7L1.7 9.6 9 9l3-7Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </svg>
              4.9 average rating
            </div>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {testimonials.map((t, idx) => (
              <FadeIn key={t.name} delay={0.14 + idx * 0.09}>
                <figure className="rounded-3xl border border-black/5 bg-white/70 p-6 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-[0_30px_90px_rgba(99,102,241,0.15)] dark:border-white/10 dark:bg-black/30">
                  <div className="flex items-center gap-3">
                    <div className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500/20 via-fuchsia-500/15 to-cyan-400/20 ring-1 ring-black/5 dark:ring-white/10">
                      <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                        {t.name
                          .split(" ")
                          .map((p) => p[0])
                          .slice(0, 2)
                          .join("")}
                      </span>
                    </div>
                    <div>
                      <figcaption className="text-sm font-semibold tracking-tight">
                        {t.name}
                      </figcaption>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {t.role}
                      </p>
                    </div>
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
                    “{t.quote}”
                  </blockquote>
                  <div className="mt-4 flex items-center gap-1 text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg
                        key={i}
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="currentColor"
                      >
                        <path d="M12 2l3 7 7 .6-5.3 4.6 1.7 7-6.4-3.9L5.3 21l1.7-7L1.7 9.6 9 9l3-7Z" />
                      </svg>
                    ))}
                  </div>
                </figure>
              </FadeIn>
            ))}
          </div>
        </section>

        <section id="faq" className="mx-auto w-full max-w-7xl px-6 pb-16 pt-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                FAQ
              </h2>
              <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-300">
                Quick answers about StudyMind AI and how it supports your learning.
              </p>
            </div>
            <a
              href="#pricing"
              className="inline-flex h-10 items-center justify-center rounded-full border border-black/10 bg-white/60 px-4 text-sm font-medium text-zinc-900 transition hover:bg-white dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-50 dark:hover:bg-white/[0.08]"
            >
              See plans
            </a>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {faqs.map((f, idx) => (
              <FadeIn key={f.q} delay={0.12 + idx * 0.06}>
                <details className="group rounded-3xl border border-black/5 bg-white/70 p-5 backdrop-blur transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-black/30">
                  <summary className="cursor-pointer list-none">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-sm font-semibold tracking-tight">
                        {f.q}
                      </h3>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="faqChevron mt-1 h-5 w-5 shrink-0 text-zinc-500 transition dark:text-zinc-400"
                        fill="none"
                      >
                        <path
                          d="M6 9l6 6 6-6"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {f.a}
                  </p>
                </details>
              </FadeIn>
            ))}
          </div>
        </section>

        <footer className="border-t border-black/5 bg-white/60 py-10 dark:border-white/10 dark:bg-black/30">
          <div className="mx-auto w-full max-w-7xl px-6">
            <div className="grid gap-8 md:grid-cols-3">
              <div>
                <SparkleMark />
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  StudyMind AI helps you go from notes to understanding to practice—fast.
                </p>
              </div>
              <div className="grid gap-3 text-sm md:justify-self-center">
                <p className="font-semibold text-zinc-900 dark:text-zinc-50">
                  Product
                </p>
                <a
                  href="#features"
                  className="text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
                >
                  Features
                </a>
                <a
                  href="#pricing"
                  className="text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
                >
                  Pricing
                </a>
                <a
                  href="#faq"
                  className="text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
                >
                  FAQ
                </a>
              </div>
              <div>
                <p className="font-semibold text-zinc-900 dark:text-zinc-50">
                  Get product updates
                </p>
                <form
                  className="mt-3 flex gap-2"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <label className="sr-only" htmlFor="studymind-email">
                    Email address
                  </label>
                  <input
                    id="studymind-email"
                    className="h-11 flex-1 rounded-full border border-black/10 bg-white/70 px-4 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-indigo-500/40 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-50"
                    placeholder="you@example.com"
                    type="email"
                    required
                  />
                  <button
                    type="submit"
                    className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-900 px-4 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-white"
                  >
                    Subscribe
                  </button>
                </form>
                <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                  No spam. Unsubscribe anytime.
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 border-t border-black/5 pt-6 text-xs text-zinc-500 dark:border-white/10 dark:text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
              <p>© {new Date().getFullYear()} StudyMind AI. All rights reserved.</p>
              <div className="flex items-center gap-4">
                <a
                  href="#"
                  className="hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  Privacy
                </a>
                <a
                  href="#"
                  className="hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  Terms
                </a>
                <a
                  href="#"
                  className="hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  Contact
                </a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
