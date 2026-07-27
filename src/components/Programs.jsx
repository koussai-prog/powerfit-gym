import {
  Dumbbell,
  HeartPulse,
  Flame,
  Users,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import Container from "./Container";

const programs = [
  {
    icon: Dumbbell,
    title: "Strength Training",
    description:
      "Build muscle and increase strength with professional coaching.",
  },
  {
    icon: Flame,
    title: "Fat Burning",
    description:
      "High-intensity workouts designed to maximize calorie burn.",
  },
  {
    icon: HeartPulse,
    title: "Fitness & Cardio",
    description:
      "Improve endurance and cardiovascular health with guided sessions.",
  },
  {
    icon: Users,
    title: "Group Classes",
    description:
      "Train with others in energetic and motivating group workouts.",
  },
];

function Programs() {
  return (
   <motion.section
  id="programs"
  initial={{ opacity: 0, y: 60 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.6 }}
>
      <Container>
        <div className="mb-16 text-center">
          <span className="inline-block rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-[var(--color-dark)]">
            Our Programs
          </span>

          <h2 className="mt-5 text-4xl font-extrabold text-[var(--color-dark)]">
            Find The Perfect Training Program
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-[var(--color-text-muted)]">
            Whether your goal is building muscle, losing weight, or improving
            overall fitness, we have a program designed for you.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {programs.map((program) => {
            const Icon = program.icon;

            return (
              <div
                key={program.title}
                className="group rounded-3xl border border-[var(--color-border)] bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[var(--color-primary)] hover:shadow-2xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-white transition-transform duration-300 group-hover:scale-110">
                  <Icon size={30} />
                </div>

                <h3 className="mt-8 text-2xl font-bold text-[var(--color-dark)]">
                  {program.title}
                </h3>

                <p className="mt-4 leading-7 text-[var(--color-text-muted)]">
                  {program.description}
                </p>

                <button className="mt-8 flex items-center gap-2 font-semibold text-[var(--color-primary)] transition-all duration-300 group-hover:gap-4">
                  Learn More
                  <ArrowRight size={18} />
                </button>
              </div>
            );
          })}
        </div>
      </Container>
    </motion.section>
  );
}

export default Programs;