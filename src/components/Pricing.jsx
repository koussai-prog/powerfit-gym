import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { useOutletContext } from "react-router-dom";

import Container from "./Container";
import Button from "./Button";

const plans = [
  {
    name: "Basic",
    price: "$29",
    period: "/month",
    featured: false,
    features: [
      "Gym Access",
      "Locker Room",
      "Free Assessment",
      "Basic Support",
    ],
  },
  {
    name: "Premium",
    price: "$59",
    period: "/month",
    featured: true,
    features: [
      "Unlimited Access",
      "Personal Trainer",
      "Nutrition Plan",
      "Group Classes",
      "Priority Support",
    ],
  },
  {
    name: "Elite",
    price: "$99",
    period: "/month",
    featured: false,
    features: [
      "Everything in Premium",
      "VIP Lounge",
      "Recovery Sessions",
      "Body Analysis",
      "24/7 Access",
    ],
  },
];

function Pricing() {
  const { openMembershipModal } = useOutletContext();

  return (
    <motion.section
      id="pricing"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="bg-slate-50 py-24"
    >
      <Container>
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-[var(--color-dark)]">
            Pricing Plans
          </span>

          <h2 className="mt-5 text-4xl font-extrabold text-[var(--color-dark)] lg:text-5xl">
            Choose Your Membership
          </h2>

          <p className="mt-6 text-lg text-[var(--color-text-muted)]">
            Flexible plans designed for beginners and professional athletes.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl border p-10 transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl ${
                plan.featured
                  ? "scale-105 border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                  : "border-[var(--color-border)] bg-white"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-white px-5 py-2 text-sm font-bold text-[var(--color-primary)] shadow-lg">
                  Most Popular
                </span>
              )}

              <h3 className="mt-6 text-3xl font-bold">{plan.name}</h3>

              <div className="mt-6 flex items-end gap-2">
                <span className="text-5xl font-extrabold">{plan.price}</span>

                <span
                  className={
                    plan.featured
                      ? "text-white/80"
                      : "text-[var(--color-text-muted)]"
                  }
                >
                  {plan.period}
                </span>
              </div>

              <ul className="mt-10 space-y-4">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3"
                  >
                    <div
                      className={`flex h-7 w-7 items-center justify-center rounded-full ${
                        plan.featured
                          ? "bg-white text-[var(--color-primary)]"
                          : "bg-[var(--color-primary)] text-white"
                      }`}
                    >
                      <Check size={16} />
                    </div>

                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <Button
                  variant={plan.featured ? "secondary" : "primary"}
                  className="w-full justify-center"
                  onClick={() => openMembershipModal(plan.name)}
                >
                  Choose Plan
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </motion.section>
  );
}

export default Pricing;