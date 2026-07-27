import { Quote, Star } from "lucide-react";
import { motion } from "framer-motion";

import Container from "./Container";

const testimonials = [
  {
    name: "James Wilson",
    role: "Member for 2 Years",
    image: "https://i.pravatar.cc/150?img=12",
    review:
      "PowerFit completely changed my lifestyle. The trainers are professional and the atmosphere keeps me motivated every day.",
  },
  {
    name: "Sophia Brown",
    role: "Fitness Enthusiast",
    image: "https://i.pravatar.cc/150?img=32",
    review:
      "The equipment is outstanding, and the personalized workout plans helped me achieve results much faster than expected.",
  },
  {
    name: "Michael Carter",
    role: "Athlete",
    image: "https://i.pravatar.cc/150?img=15",
    review:
      "I've trained at many gyms, but PowerFit delivers the best coaching experience I've ever had.",
  },
];

function Testimonials() {
  return (
    <motion.section
      id="testimonials"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="bg-white py-24"
    >
      <Container>
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-[var(--color-dark)]">
            Testimonials
          </span>

          <h2 className="mt-5 text-4xl font-extrabold text-[var(--color-dark)] lg:text-5xl">
            What Our Members Say
          </h2>

          <p className="mt-6 text-lg text-[var(--color-text-muted)]">
            Real stories from members who transformed their lives with PowerFit.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-[var(--color-border)] bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded-full object-cover"
                />

                <Quote
                  className="text-[var(--color-primary)]"
                  size={36}
                />
              </div>

              <div className="mt-6 flex gap-1 text-yellow-500">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    size={18}
                    fill="currentColor"
                  />
                ))}
              </div>

              <p className="mt-6 leading-8 text-[var(--color-text-muted)]">
                "{item.review}"
              </p>

              <div className="mt-8 border-t border-[var(--color-border)] pt-5">
                <h3 className="text-lg font-bold text-[var(--color-dark)]">
                  {item.name}
                </h3>

                <p className="text-sm text-[var(--color-text-muted)]">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </motion.section>
  );
}

export default Testimonials;