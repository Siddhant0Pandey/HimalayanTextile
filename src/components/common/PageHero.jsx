import React from "react";
import { Link } from "react-router-dom";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  imageSrc,
  imageAlt = "",
  breadcrumbs = [],
}) {
  return (
    <section className="relative overflow-hidden bg-[#14261C] text-[#FBF9F5] min-h-[46dvh] md:min-h-[54dvh] flex items-end">
      {imageSrc && (
        <img
          src={imageSrc}
          alt={imageAlt}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
        />
      )}

      {/* Layered atmospheric scrim for editorial legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0D1912] via-[#14261C]/65 to-[#0D1912]/40"
        aria-hidden="true"
      />

      <div className="relative z-10 editorial-container py-14 md:py-20">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#FBF9F5]/70">
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.label} className="inline-flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  {crumb.to ? (
                    <Link
                      to={crumb.to}
                      className="hover:text-[#FBF9F5] transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#B88A44]">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {eyebrow && (
          <p className="text-xs md:text-sm uppercase tracking-[0.24em] text-[#B88A44] font-semibold mb-3">
            {eyebrow}
          </p>
        )}

        <h1 className="font-serif-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-semibold leading-[1.04] text-[#FBF9F5] max-w-4xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-4 text-base md:text-xl text-[#FBF9F5]/85 max-w-2xl leading-relaxed font-light">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
