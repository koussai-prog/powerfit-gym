import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import Container from "./Container";

const faqs = [
  {
    question: "Do I need previous gym experience?",
    answer:
      "No. Our programs are designed for all fitness levels, from complete beginners to professional athletes.",
  },
  {
    question: "Can I cancel my membership anytime?",
    answer:
      "Yes. You can upgrade, downgrade or cancel your membership according to our membership policy.",
  },
  {
    question: "Do you provide personal trainers?",
    answer:
      "Yes. Certified personal trainers are available with Premium and Elite memberships.",
  },
  {
    question: "Are nutrition plans included?",
    answer:
      "Nutrition guidance and personalized meal plans are included with Premium and Elite packages.",
  },
];

function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <motion.section
      id="faq"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="bg-slate-50 py-24"
    >
      <Container>
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-[var(--color-dark)]">
            FAQ
          </span>

          <h2 className="mt-5 text-4xl font-extrabold text-[var(--color-dark)] lg:text-5xl">
            Frequently Asked Questions
          </h2>

          <p className="mt-6 text-lg leading-8 text-[var(--color-text-muted)]">
            Everything you need to know before joining PowerFit.
          </p>
        </div>

        <div className="mx-auto max-w-4xl space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-sm"
            >
              <button
                onClick={() => setOpen(open === index ? -1 : index)}
                className="flex w-full items-center justify-between p-6 text-left transition hover:bg-slate-50"
              >
                <span className="text-lg font-semibold text-[var(--color-dark)]">
                  {faq.question}
                </span>

                <ChevronDown
                  size={22}
                  className={`transition-transform duration-300 ${
                    open === index ? "rotate-180 text-[var(--color-primary)]" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {open === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-[var(--color-border)] px-6 py-5 leading-7 text-[var(--color-text-muted)]">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </Container>
    </motion.section>
  );
}

export default FAQ;