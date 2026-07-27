import { useState } from "react";
import { Dumbbell } from "lucide-react";
import Container from "./Container";
import { motion } from "framer-motion";
const workouts = {
  Beginner: {
    title: "Beginner Plan",
    days: [
      "Monday — Full Body",
      "Wednesday — Cardio & Core",
      "Friday — Upper Body",
    ],
  },

  Intermediate: {
    title: "Intermediate Plan",
    days: [
      "Monday — Chest & Triceps",
      "Tuesday — Back & Biceps",
      "Thursday — Legs",
      "Saturday — Shoulders & Core",
    ],
  },

  Advanced: {
    title: "Advanced Plan",
    days: [
      "Monday — Push",
      "Tuesday — Pull",
      "Wednesday — Legs",
      "Thursday — Upper Body",
      "Friday — Lower Body",
      "Saturday — Conditioning",
    ],
  },
};

function WorkoutPlanner() {
  const [level, setLevel] = useState("Beginner");

  return (
    <motion.section
  id="WorkoutPlanner"
  initial={{ opacity: 0, y: 60 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.6 }}
>
      <Container>

        <div className="mx-auto max-w-3xl text-center">

          <span className="rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-[var(--color-dark)]">
            Workout Planner
          </span>

          <h2 className="mt-5 text-4xl font-extrabold text-[var(--color-dark)]">
            Choose Your Training Level
          </h2>

          <p className="mt-5 text-lg text-[var(--color-text-muted)]">
            Instantly preview a weekly workout plan based on your experience.
          </p>

        </div>

        <div className="mx-auto mt-16 max-w-3xl rounded-3xl border border-[var(--color-border)] bg-white p-10">

          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="w-full rounded-xl border border-[var(--color-border)] px-5 py-4 outline-none focus:border-[var(--color-primary)]"
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>

          <div className="mt-10 rounded-2xl bg-slate-50 p-8">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[var(--color-primary)] p-3 text-white">
                <Dumbbell size={22} />
              </div>

              <h3 className="text-2xl font-bold">
                {workouts[level].title}
              </h3>
            </div>

            <ul className="mt-8 space-y-4">
              {workouts[level].days.map((day) => (
                <li
                  key={day}
                  className="rounded-xl border border-[var(--color-border)] bg-white p-4"
                >
                  {day}
                </li>
              ))}
            </ul>

          </div>

        </div>

      </Container>
    </motion.section>
  );
}

export default WorkoutPlanner;