"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, MapPin } from "lucide-react";

import FloatingHearts from "@/components/FloatingHearts";
import ProgressBar from "@/components/ProgressBar";
import StepContainer from "@/components/StepContainer";
import QuestionCard from "@/components/QuestionCard";
import AnimatedButton from "@/components/AnimatedButton";
import DodgeButton from "@/components/DodgeButton";
import HeartBurst from "@/components/HeartBurst";
import ConfettiHearts from "@/components/ConfettiHearts";
import type { Answers, MeetWhen, OptionItem } from "@/lib/types";

const TOTAL_STEPS = 7;

const WHEN_OPTIONS: { id: MeetWhen; label: string }[] = [
  { id: "Tomorrow", label: "Tomorrow" },
  { id: "This weekend", label: "This weekend" },
  { id: "Next week", label: "Next week" },
  { id: "Custom", label: "Pick a custom date" },
];

const WHERE_OPTIONS: OptionItem[] = [
  { id: "Coffee shop", label: "Coffee shop", emoji: "☕" },
  { id: "Restaurant", label: "Restaurant", emoji: "🍽️" },
  { id: "Park walk", label: "Park walk", emoji: "🌳" },
  { id: "Surprise place", label: "Surprise place", emoji: "🎁" },
];

const FOOD_OPTIONS: OptionItem[] = [
  { id: "Pizza", label: "Pizza", emoji: "🍕" },
  { id: "Cake and desserts", label: "Cake and desserts", emoji: "🍰" },
  { id: "Coffee and sweets", label: "Coffee and sweets", emoji: "☕" },
  { id: "Ice cream", label: "Ice cream", emoji: "🍦" },
  { id: "Chocolate", label: "Chocolate", emoji: "🍫" },
];

const VIBE_OPTIONS: OptionItem[] = [
  { id: "Romantic", label: "Romantic", emoji: "🌹" },
  { id: "Funny", label: "Funny", emoji: "😄" },
  { id: "Adventure", label: "Adventure", emoji: "🧭" },
  { id: "Relaxing", label: "Relaxing", emoji: "🌙" },
];

const initialAnswers: Answers = {
  meetWhen: null,
  customDate: "",
  meetWhere: null,
  food: null,
  vibe: null,
};

function formatWhen(answers: Answers): string {
  if (answers.meetWhen === "Custom") {
    if (!answers.customDate) return "A date of your choosing";
    const d = new Date(answers.customDate + "T00:00:00");
    if (Number.isNaN(d.getTime())) return answers.customDate;
    return d.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  }
  return answers.meetWhen ?? "—";
}

export default function Home() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [showBurst, setShowBurst] = useState(false);
  const questionBoundsRef = useRef<HTMLDivElement>(null!);

  const goNext = () => setStep((s) => Math.min(TOTAL_STEPS - 1, s + 1));
  const goBack = () => setStep((s) => Math.max(0, s - 1));

  const handleYes = () => {
    setShowBurst(true);
  };

  const canProceedWhen =
    answers.meetWhen !== null &&
    (answers.meetWhen !== "Custom" || answers.customDate.length > 0);
  const canProceedWhere = answers.meetWhere !== null;
  const canProceedFood = answers.food !== null;
  const canProceedVibe = answers.vibe !== null;

  return (
    <main className="relative min-h-[100dvh] w-full overflow-hidden bg-yara-gradient">
      <FloatingHearts />
      {step > 0 && step < TOTAL_STEPS - 1 && (
        <ProgressBar step={step - 1} total={TOTAL_STEPS - 2} />
      )}

      {step > 1 && step < TOTAL_STEPS - 1 && (
        <button
          onClick={goBack}
          aria-label="Go back"
          className="fixed left-4 top-16 z-30 flex items-center gap-1 rounded-full bg-white/5 px-3 py-2 font-body text-xs text-white/50 backdrop-blur-sm transition hover:text-white/80 sm:left-6 sm:top-20"
        >
          <ChevronLeft size={14} />
          Back
        </button>
      )}

      <AnimatePresence mode="wait">
        {step === 0 && (
          <StepContainer stepKey="intro">
            <QuestionCard
              eyebrow="A little note"
              title={
                <>
                  Hey Yara <span className="not-italic">❤️</span>
                </>
              }
              subtitle="I have something special to ask you..."
            >
              <AnimatedButton variant="primary" fullWidth onClick={goNext}>
                NEXT →
              </AnimatedButton>
            </QuestionCard>
          </StepContainer>
        )}

        {step === 1 && (
          <StepContainer stepKey="question">
            <QuestionCard
              eyebrow="Step one"
              title={
                <>
                  Would you like to meet me? <span className="not-italic">❤️</span>
                </>
              }
            >
              <div
                ref={questionBoundsRef}
                className="relative flex min-h-[7rem] w-full flex-wrap items-center justify-center gap-4"
              >
                <AnimatedButton variant="primary" onClick={handleYes}>
                  YES ❤️
                </AnimatedButton>
                <DodgeButton boundsRef={questionBoundsRef} />
              </div>
            </QuestionCard>
          </StepContainer>
        )}

        {step === 2 && (
          <StepContainer stepKey="when">
            <QuestionCard eyebrow="Step two" title="When would you like to meet?">
              <div className="flex w-full flex-col gap-3">
                {WHEN_OPTIONS.map((opt) => (
                  <AnimatedButton
                    key={opt.id}
                    variant="option"
                    fullWidth
                    selected={answers.meetWhen === opt.id}
                    onClick={() =>
                      setAnswers((a) => ({ ...a, meetWhen: opt.id }))
                    }
                  >
                    {opt.label}
                  </AnimatedButton>
                ))}

                <AnimatePresence>
                  {answers.meetWhen === "Custom" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <input
                        type="date"
                        value={answers.customDate}
                        onChange={(e) =>
                          setAnswers((a) => ({ ...a, customDate: e.target.value }))
                        }
                        className="mt-1 w-full rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-4 font-body text-[15px] text-cream/90 outline-none [color-scheme:dark] focus:border-rose-soft/60"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatedButton
                  variant="primary"
                  fullWidth
                  disabled={!canProceedWhen}
                  onClick={goNext}
                  className="mt-2"
                >
                  NEXT →
                </AnimatedButton>
              </div>
            </QuestionCard>
          </StepContainer>
        )}

        {step === 3 && (
          <StepContainer stepKey="where">
            <QuestionCard eyebrow="Step three" title="Where should we meet? 📍">
              <div className="grid w-full grid-cols-2 gap-3">
                {WHERE_OPTIONS.map((opt) => (
                  <AnimatedButton
                    key={opt.id}
                    variant="option"
                    selected={answers.meetWhere === opt.id}
                    onClick={() =>
                      setAnswers((a) => ({ ...a, meetWhere: opt.id }))
                    }
                    className="py-5 text-center"
                    contentClassName="flex flex-col items-center justify-center gap-1"
                  >
                    <span className="text-2xl">{opt.emoji}</span>
                    <span className="text-[13px] sm:text-sm">{opt.label}</span>
                  </AnimatedButton>
                ))}
              </div>
              <AnimatedButton
                variant="primary"
                fullWidth
                disabled={!canProceedWhere}
                onClick={goNext}
                className="mt-6"
              >
                NEXT →
              </AnimatedButton>
            </QuestionCard>
          </StepContainer>
        )}

        {step === 4 && (
          <StepContainer stepKey="food">
            <QuestionCard eyebrow="Step four" title="What would you like to eat? 🍰">
              <div className="flex w-full flex-col gap-3">
                {FOOD_OPTIONS.map((opt) => (
                  <AnimatedButton
                    key={opt.id}
                    variant="option"
                    fullWidth
                    selected={answers.food === opt.id}
                    onClick={() => setAnswers((a) => ({ ...a, food: opt.id }))}
                  >
                    <span className="text-xl">{opt.emoji}</span>
                    {opt.label}
                  </AnimatedButton>
                ))}
                <AnimatedButton
                  variant="primary"
                  fullWidth
                  disabled={!canProceedFood}
                  onClick={goNext}
                  className="mt-2"
                >
                  NEXT →
                </AnimatedButton>
              </div>
            </QuestionCard>
          </StepContainer>
        )}

        {step === 5 && (
          <StepContainer stepKey="vibe">
            <QuestionCard eyebrow="Step five" title="What kind of vibe do you want? ❤️">
              <div className="grid w-full grid-cols-2 gap-3">
                {VIBE_OPTIONS.map((opt) => (
                  <AnimatedButton
                    key={opt.id}
                    variant="option"
                    selected={answers.vibe === opt.id}
                    onClick={() => setAnswers((a) => ({ ...a, vibe: opt.id }))}
                    className="py-5 text-center"
                    contentClassName="flex flex-col items-center justify-center gap-1"
                  >
                    <span className="text-2xl">{opt.emoji}</span>
                    <span className="text-[13px] sm:text-sm">{opt.label}</span>
                  </AnimatedButton>
                ))}
              </div>
              <AnimatedButton
                variant="primary"
                fullWidth
                disabled={!canProceedVibe}
                onClick={goNext}
                className="mt-6"
              >
                NEXT →
              </AnimatedButton>
            </QuestionCard>
          </StepContainer>
        )}

        {step === 6 && (
          <StepContainer stepKey="final">
            <ConfettiHearts />
            <QuestionCard
              eyebrow="It's a date"
              title={
                <>
                  Perfect <span className="not-italic">❤️</span>
                </>
              }
              subtitle="Here's what we just decided, Yara:"
            >
              <div className="flex w-full flex-col gap-3 text-left">
                <SummaryRow label="When" value={formatWhen(answers)} />
                <SummaryRow
                  label="Where"
                  value={answers.meetWhere ?? "—"}
                  icon={<MapPin size={14} className="text-rose-soft" />}
                />
                <SummaryRow label="Food" value={answers.food ?? "—"} />
                <SummaryRow label="Mood" value={answers.vibe ?? "—"} />
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="mt-8 font-display text-lg italic leading-relaxed text-cream/90"
              >
                From this moment, I&apos;ll be counting the hours until I see
                you. Thank you for saying yes, Yara — let&apos;s make it
                beautiful. ❤️
              </motion.p>
            </QuestionCard>
          </StepContainer>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showBurst && (
          <HeartBurst
            onComplete={() => {
              setShowBurst(false);
              goNext();
            }}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

function SummaryRow({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-3.5"
    >
      <span className="flex items-center gap-1.5 font-body text-xs uppercase tracking-wider text-white/45">
        {icon}
        {label}
      </span>
      <span className="font-body text-[15px] font-medium text-cream/95">
        {value}
      </span>
    </motion.div>
  );
}
