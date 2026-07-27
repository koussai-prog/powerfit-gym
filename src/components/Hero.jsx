import {
  Activity,
  Dumbbell,
  Trophy,
  ArrowUpRight,
} from "lucide-react";

import { motion } from "framer-motion";

import Button from "./Button";
import Container from "./Container";
import Stats from "./Stats";

function Hero() {
  return (
    <motion.section
      id="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="overflow-hidden bg-gradient-to-br from-white via-slate-50 to-cyan-50 py-20"
    >
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* LEFT */}
          <div>
            <span className="inline-flex rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-[var(--color-dark)]">
              Premium Fitness Club
            </span>

            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mt-6 text-5xl font-extrabold leading-tight text-[var(--color-dark)] lg:text-7xl"
            >
              Transform Your
              <span className="block text-[var(--color-primary)]">
                Body & Mind
              </span>
            </motion.h1>

            <motion.p
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-6 max-w-xl text-lg leading-8 text-[var(--color-text-muted)]"
            >
              Join PowerFit and train with professional coaches, premium
              equipment, and personalized workout programs designed to help you
              reach your goals.
            </motion.p>

            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Button
              onClick={() => document.getElementById("pricing")?.scrollIntoView({
  behavior: "smooth",
})} 
              >Start Today</Button>
              <Button 
               onClick={() => document.getElementById("programs")?.scrollIntoView({
    behavior: "smooth",
  })}
              variant="secondary">View Programs</Button>
            </motion.div>

            <div className="mt-12">
              <Stats />
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative hidden min-h-[620px] lg:block">
            <div className="absolute right-8 top-8 h-[420px] w-[420px] rounded-full bg-cyan-400/20 blur-3xl"></div>

            <div className="absolute bottom-0 left-8 h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl"></div>

            <div className="absolute right-12 top-20 w-[360px] rounded-[32px] border border-white/40 bg-white/70 p-8 shadow-2xl backdrop-blur-xl ring-1 ring-white/40">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    Weekly Progress
                  </p>

                  <h2 className="mt-2 text-4xl font-bold text-[var(--color-dark)]">
                    86%
                  </h2>
                </div>

                <div className="rounded-2xl bg-[var(--color-primary)] p-4 text-white">
                  <Activity size={30} />
                </div>
              </div>

              <div className="mt-8 h-3 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full w-[86%] rounded-full bg-gradient-to-r from-cyan-400 to-cyan-600"></div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-slate-50 p-5">
                  <Dumbbell
                    className="mb-3 text-[var(--color-primary)]"
                    size={28}
                  />

                  <h3 className="text-2xl font-bold">128</h3>

                  <p className="text-sm text-[var(--color-text-muted)]">
                    Workouts
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-5">
                  <Trophy
                    className="mb-3 text-[var(--color-primary)]"
                    size={28}
                  />

                  <h3 className="text-2xl font-bold">24</h3>

                  <p className="text-sm text-[var(--color-text-muted)]">
                    Achievements
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-24 left-4 rounded-3xl border border-white/40 bg-white/70 p-5 shadow-2xl backdrop-blur-xl ring-1 ring-white/40">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[var(--color-primary)] p-3 text-white">
                  <ArrowUpRight size={22} />
                </div>

                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    Calories Burned
                  </p>

                  <h3 className="text-3xl font-bold text-[var(--color-dark)]">
                    1,280
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </motion.section>
  );
}

export default Hero;