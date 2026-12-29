"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F4ED] px-6 py-20 text-[#172522]">
      <div className="w-full max-w-lg border border-[#D9DED5] bg-[#FFFFFF] p-8">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#52655C]">
          Unexpected error
        </p>
        <h1 className="crisp-h2 mt-3 text-[#172522]">
          Something interrupted this view.
        </h1>
        <p className="mt-4 text-base leading-7 text-[#52655C]">
          You can try reloading this section or return to the CRISP homepage.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="min-h-11 rounded-[4px] bg-[#D4F53C] px-5 py-2.5 font-display text-sm font-semibold text-[#172522] hover:bg-[#c5e62f]"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-[4px] border border-[#172522] px-5 py-2.5 font-display text-sm font-semibold text-[#172522] hover:bg-[#172522] hover:text-[#F5F4ED]"
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}
