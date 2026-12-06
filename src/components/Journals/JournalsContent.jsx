import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, User } from "lucide-react";
import { blogPosts } from "../data/journalPosts";
import Reveal from "../common/Reveal";

function JournalsContent() {
  const [featuredPost, ...restPosts] = blogPosts;

  return (
    <section className="py-20 md:py-24 bg-[#FBF9F5]">
      <div className="editorial-container space-y-14">
        {/* Featured Story */}
        {featuredPost && (
          <Reveal>
            <article className="rounded-3xl bg-[#F3EFE6] border border-[#E6DFD1] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm">
              <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-[#E6DFD1] overflow-hidden">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#E8F2EC] text-[#1B6B42] text-xs uppercase tracking-[0.18em] font-semibold">
                    Featured Article
                  </span>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#525E56]">
                    <span className="inline-flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#B88A44]" aria-hidden="true" />
                      {featuredPost.author}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#B88A44]" aria-hidden="true" />
                      {featuredPost.date}
                    </span>
                  </div>

                  <h2 className="font-serif-display text-3xl md:text-4xl font-semibold text-[#14261C] leading-tight">
                    <Link
                      to={featuredPost.link}
                      className="hover:text-[#1B6B42] transition-colors"
                    >
                      {featuredPost.title}
                    </Link>
                  </h2>

                  <p className="text-sm md:text-base text-[#525E56] leading-relaxed">
                    {featuredPost.titleShortDescription}
                  </p>
                </div>

                <div>
                  <Link
                    to={featuredPost.link}
                    className="group inline-flex items-center gap-2 bg-[#14261C] text-[#FBF9F5] px-6 py-3 rounded-full text-sm font-medium hover:bg-[#1B6B42] transition-colors"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Remaining Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {restPosts.map((post, index) => (
            <Reveal key={post.id} delay={(index % 3) * 70}>
              <article className="group h-full bg-[#F3EFE6] border border-[#E6DFD1] rounded-2xl overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-shadow">
                <Link
                  to={post.link}
                  className="aspect-[16/10] overflow-hidden bg-[#E6DFD1] block"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 text-xs text-[#525E56]">
                      <span className="inline-flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#B88A44]" aria-hidden="true" />
                        {post.author}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#B88A44]" aria-hidden="true" />
                        {post.date}
                      </span>
                    </div>

                    <h3 className="font-serif-display text-2xl font-semibold text-[#14261C] leading-snug">
                      <Link
                        to={post.link}
                        className="hover:text-[#1B6B42] transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h3>

                    <p className="text-sm text-[#525E56] line-clamp-3 leading-relaxed">
                      {post.titleShortDescription}
                    </p>
                  </div>

                  <div className="pt-2">
                    <Link
                      to={post.link}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B6B42] hover:text-[#14261C] transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default JournalsContent;
