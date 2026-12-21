import React from "react";
import { Link } from "react-router-dom";

export default function PageHero({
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
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      )}

      {/* Photo at full strength; dark fade only behind the title at the bottom */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0D1912]/95 via-[#0D1912]/75 via-55% to-[#0D1912]/10"
        aria-hidden="true"
      />

      <div className="relative z-10 editorial-container py-14 md:py-20">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#FBF9F5]/85">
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
                    <span className="text-[#FBF9F5] font-semibold" aria-current="page">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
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
