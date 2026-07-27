import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import Container from "./Container";
import { motion } from "framer-motion";
function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");

  const result = useMemo(() => {
    const h = Number(height);
    const w = Number(weight);

    if (!h || !w) return null;

    const bmi = w / Math.pow(h / 100, 2);

    let status = "";

    if (bmi < 18.5) status = "Underweight";
    else if (bmi < 25) status = "Normal Weight";
    else if (bmi < 30) status = "Overweight";
    else status = "Obese";

    return {
      bmi: bmi.toFixed(1),
      status,
    };
  }, [height, weight]);

  return (
   <motion.section
  id="BMICalculator"
  initial={{ opacity: 0, y: 60 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.6 }}
>
      <Container>

        <div className="mx-auto max-w-3xl text-center">

          <span className="rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-[var(--color-dark)]">
            BMI Calculator
          </span>

          <h2 className="mt-5 text-4xl font-extrabold text-[var(--color-dark)]">
            Check Your Body Mass Index
          </h2>

          <p className="mt-5 text-lg text-[var(--color-text-muted)]">
            Calculate your BMI in seconds and discover your current fitness
            category.
          </p>

        </div>

        <div className="mx-auto mt-16 max-w-4xl rounded-3xl border border-[var(--color-border)] bg-slate-50 p-10">

          <div className="grid gap-6 md:grid-cols-2">

            <div>
              <label className="mb-2 block font-semibold">
                Height (cm)
              </label>

              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="175"
                className="w-full rounded-xl border border-[var(--color-border)] bg-white px-5 py-4 outline-none transition focus:border-[var(--color-primary)]"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                Weight (kg)
              </label>

              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="70"
                className="w-full rounded-xl border border-[var(--color-border)] bg-white px-5 py-4 outline-none transition focus:border-[var(--color-primary)]"
              />
            </div>

          </div>

          <div className="mt-10 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-white">
              <Calculator size={30} />
            </div>
          </div>

          {result && (
            <div className="mt-10 rounded-2xl bg-white p-8 text-center shadow-sm">

              <h3 className="text-2xl font-bold text-[var(--color-dark)]">
                Your BMI
              </h3>

              <p className="mt-5 text-6xl font-extrabold text-[var(--color-primary)]">
                {result.bmi}
              </p>

              <p className="mt-4 text-xl font-semibold">
                {result.status}
              </p>

            </div>
          )}

        </div>

      </Container>
    </motion.section>
  );
}

export default BMICalculator;