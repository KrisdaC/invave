"use client";

export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-50 flex h-10 w-10 items-center justify-center text-white/70 transition-colors hover:text-white"
    >
      <svg viewBox="0 0 100 100" className="h-7 w-7">
        <polygon
          points="50,20 85,80 15,80"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
