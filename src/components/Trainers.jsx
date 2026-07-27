import { Dumbbell, HeartPulse, Apple, ShieldCheck, Star } from "lucide-react";
import Container from "./Container";
import { motion } from "framer-motion";
const trainers = [
  {
    icon: Dumbbell,
    title: "Strength Coach",
    experience: "8+ Years Experience",
    description:
      "Build strength and muscle using proven training methods.",
  },
  {
    icon: HeartPulse,
    title: "Cardio Expert",
    experience: "6+ Years Experience",
    description:
      "Increase endurance and improve cardiovascular performance.",
  },
  {
    icon: Apple,
    title: "Nutrition Coach",
    experience: "Certified Specialist",
    description:
      "Personal nutrition plans to maximize your fitness results.",
  },
  {
    icon: ShieldCheck,
    title: "Recovery Coach",
    experience: "Mobility & Recovery",
    description:
      "Improve flexibility and reduce injury risk with guided recovery.",
  },
];

function Trainers() {
  return (
    <motion.section
  id="trainers"
  initial={{ opacity: 0, y: 60 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.6 }}
>
      <Container>
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-[var(--color-dark)]">
            Our Experts
          </span>

          <h2 className="mt-5 text-4xl font-extrabold text-[var(--color-dark)] lg:text-5xl">
            Meet Our Professional Coaches
          </h2>

          <p className="mt-6 text-lg leading-8 text-[var(--color-text-muted)]">
            Our certified team is committed to helping you achieve your goals
            through personalized coaching and professional guidance.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {trainers.map((trainer) => {
            const Icon = trainer.icon;

            return (
              <div
                key={trainer.title}
                className="group rounded-3xl border border-[var(--color-border)] bg-slate-50 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[var(--color-primary)] hover:shadow-2xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-white transition-transform duration-300 group-hover:scale-110">
                  <Icon size={30} />
                </div>

                <h3 className="mt-8 text-2xl font-bold text-[var(--color-dark)]">
                  {trainer.title}
                </h3>

                <div className="mt-4 flex items-center gap-1 text-yellow-500">
                  {[...Array(5)].map((_, index) => (
                    <Star key={index} size={16} fill="currentColor" />
                  ))}
                </div>

                <p className="mt-4 font-semibold text-[var(--color-primary)]">
                  {trainer.experience}
                </p>

                <p className="mt-4 leading-7 text-[var(--color-text-muted)]">
                  {trainer.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </motion.section>
  );
}

export default Trainers;