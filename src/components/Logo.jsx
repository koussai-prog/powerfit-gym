function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-primary)] font-black text-white shadow-md">
        P
      </div>

      <div>
        <h1 className="text-xl font-extrabold tracking-tight text-[var(--color-dark)]">
          PowerFit
        </h1>

        <p className="text-xs tracking-[0.25em] uppercase text-[var(--color-text-muted)]">
          Fitness Club
        </p>
      </div>
    </div>
  );
}

export default Logo;