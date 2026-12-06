import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function NoPage() {
  return (
    <section className="min-h-[75dvh] bg-[#FBF9F5] text-[#18201B] flex items-center justify-center px-6 py-20 linen-grid-bg">
      <div className="text-center max-w-lg bg-[#F3EFE6] border border-[#E6DFD1] rounded-3xl p-10 md:p-14 shadow-sm">
        <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold mb-3">
          Uncharted Thread
        </p>
        <h1 className="font-serif-display text-7xl md:text-8xl font-semibold text-[#14261C] leading-none">
          404
        </h1>
        <h2 className="font-serif-display mt-4 text-2xl md:text-3xl font-semibold text-[#18201B]">
          Page Not Found
        </h2>
        <p className="mt-3 text-[#525E56] text-base leading-relaxed">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 bg-[#14261C] text-[#FBF9F5] px-7 py-3.5 rounded-full font-medium text-sm hover:bg-[#1B6B42] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
      </div>
    </section>
  );
}

export default NoPage;
