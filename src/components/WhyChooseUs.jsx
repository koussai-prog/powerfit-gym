import {
  ShieldCheck,
  Dumbbell,
  Users,
  Clock3,
} from "lucide-react";
import { motion } from "framer-motion";

import Container from "./Container";

const features = [
  {
    icon: Dumbbell,
    title: "Modern Equipment",
    description:
      "Train with the latest professional fitness equipment designed for every goal.",
  },
  {
    icon: Users,
    title: "Expert Trainers",
    description:
      "Certified coaches ready to guide you with personalized workout programs.",
  },
  {
    icon: Clock3,
    title: "Flexible Schedule",
    description:
      "Open every day with flexible training hours that fit your lifestyle.",
  },
  {
    icon: ShieldCheck,
    title: "Healthy Environment",
    description:
      "Clean, safe and motivating spaces to help you stay focused on your fitness journey.",
  },
];

function WhyChooseUs() {
  return (
    <motion.section
      id="features"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="bg-slate-50 py-24"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-[var(--color-dark)]">
            Why Choose Us
          </span>

          <h2 className="mt-5 text-4xl font-extrabold text-[var(--color-dark)] lg:text-5xl">
            Everything You Need To Reach Your Goals
          </h2>

          <p className="mt-6 text-lg leading-8 text-[var(--color-text-muted)]">
            We provide a complete fitness experience with professional coaching,
            premium equipment and an inspiring environment.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-3xl border border-[var(--color-border)] bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-white">
                  <Icon size={30} />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-[var(--color-dark)]">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-[var(--color-text-muted)]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </motion.section>
  );
}

export default WhyChooseUs;