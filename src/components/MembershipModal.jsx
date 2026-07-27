import { useEffect, useState } from "react";
import { X } from "lucide-react";

function MembershipModal({
  open,
  onClose,
  selectedPlan = "Premium",
}) {
  const [plan, setPlan] = useState(selectedPlan);

  useEffect(() => {
    setPlan(selectedPlan);
  }, [selectedPlan]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 p-4">
      <div className="relative w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl">

        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-lg p-2 transition hover:bg-slate-100"
        >
          <X size={22} />
        </button>

        <h2 className="text-3xl font-bold text-[var(--color-dark)]">
          Join PowerFit
        </h2>

        <p className="mt-3 text-[var(--color-text-muted)]">
          Complete the form below and we'll contact you shortly.
        </p>

        <form
          className="mt-8 space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            alert(`Registration sent for ${plan} plan.`);
            onClose();
          }}
        >
          <input
            type="text"
            placeholder="Full Name"
            required
            className="w-full rounded-xl border border-[var(--color-border)] px-5 py-4 outline-none focus:border-[var(--color-primary)]"
          />

          <input
            type="email"
            placeholder="Email Address"
            required
            className="w-full rounded-xl border border-[var(--color-border)] px-5 py-4 outline-none focus:border-[var(--color-primary)]"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            required
            className="w-full rounded-xl border border-[var(--color-border)] px-5 py-4 outline-none focus:border-[var(--color-primary)]"
          />

          <select
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            className="w-full rounded-xl border border-[var(--color-border)] px-5 py-4 outline-none focus:border-[var(--color-primary)]"
          >
            <option>Basic</option>
            <option>Premium</option>
            <option>Elite</option>
          </select>

          <button
            type="submit"
            className="w-full rounded-xl bg-[var(--color-primary)] py-4 font-semibold text-white transition hover:opacity-90"
          >
            Register Now
          </button>
        </form>
      </div>
    </div>
  );
}

export default MembershipModal;