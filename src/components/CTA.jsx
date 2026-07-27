import { ArrowRight, Phone } from "lucide-react";
import { motion } from "framer-motion";

import Container from "./Container";
import Button from "./Button";

function CTA() {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="py-24"
    >
      <Container>
        <div className="overflow-hidden rounded-[40px] bg-[var(--color-dark)] px-8 py-20 text-center lg:px-20">

          <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-[var(--color-primary)]">
            Join PowerFit Today
          </span>

          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight text-white lg:text-6xl">
            Start Your Fitness Journey With Us
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Join thousands of members transforming their lives through
            professional coaching, premium equipment and personalized training
            programs.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">

            <Button
              className="px-8 py-4"
              onClick={() =>
                document
                  .getElementById("pricing")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Get Started
              <ArrowRight size={20} className="ml-2" />
            </Button>

            <Button
              variant="secondary"
              className="px-8 py-4"
              onClick={() =>
                document
                  .getElementById("footer")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <Phone size={18} className="mr-2" />
              Contact Us
            </Button>

          </div>

        </div>
      </Container>
    </motion.section>
  );
}

export default CTA;