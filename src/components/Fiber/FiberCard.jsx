import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const FiberCard = ({ imageSrc, title, description, link }) => {
  return (
    <article className="group h-full bg-[#F3EFE6] border border-[#E6DFD1] rounded-md overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-all">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#E6DFD1]">
        <img
          src={imageSrc}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="font-serif-display text-2xl font-semibold text-[#14261C] mb-2">
            {title}
          </h3>
          <p className="text-sm text-[#525E56] leading-relaxed">
            {description}
          </p>
        </div>

        {link && (
          <div className="pt-2">
            <Link
              to={link}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B6B42] hover:text-[#14261C] transition-colors"
            >
              <span>View Creation Process</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
};

export default FiberCard;
