import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { blogPosts } from "../data/journalPosts";

function JournalsDetails() {
  const { slug } = useParams();
  const blog = blogPosts.find((post) => post.slug === slug);

  if (!blog) {
    return (
      <section className="py-28 bg-[#FBF9F5] text-center editorial-container">
        <h1 className="font-serif-display text-4xl font-semibold text-[#14261C]">
          Article Not Found
        </h1>
        <p className="text-[#525E56] mt-3 mb-6">
          The journal article you requested could not be found.
        </p>
        <Link
          to="/journals"
          className="inline-flex items-center gap-2 bg-[#14261C] text-[#FBF9F5] px-6 py-3 rounded-full text-sm font-medium hover:bg-[#1B6B42] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Journals</span>
        </Link>
      </section>
    );
  }

  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <article className="bg-[#FBF9F5] text-[#18201B] py-14 md:py-20">
      <div className="editorial-container max-w-4xl">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#525E56]">
            <li>
              <Link to="/" className="hover:text-[#1B6B42]">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/journals" className="hover:text-[#1B6B42]">
                Journals
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-[#B88A44] truncate max-w-[16rem]">{blog.title}</li>
          </ol>
        </nav>

        {/* Article Header */}
        <header className="space-y-5 mb-10">
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#525E56]">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#B88A44]" aria-hidden="true" />
              By {blog.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#B88A44]" aria-hidden="true" />
              {blog.date}
            </span>
          </div>

          <h1 className="font-serif-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold text-[#14261C] leading-[1.08]">
            {blog.title}
          </h1>

          <p className="text-lg text-[#525E56] leading-relaxed">
            {blog.titleShortDescription}
          </p>
        </header>

        {/* Hero Image */}
        <div className="aspect-[16/9] rounded-3xl overflow-hidden border border-[#E6DFD1] shadow-md bg-[#F3EFE6] mb-12">
          <img
            src={blog.image}
            alt={blog.title}
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Long-form Reading Column */}
        <div className="max-w-3xl space-y-6 text-base md:text-lg text-[#18201B]/90 leading-relaxed">
          <p>{blog.description.description1}</p>
          {blog.description.description2 && (
            <p className="font-medium text-[#14261C]">
              {blog.description.description2}
            </p>
          )}

          <div className="space-y-8 pt-4">
            {blog.description.sections.map((section) => (
              <section key={section.heading} className="space-y-2.5">
                <h2 className="font-serif-display text-2xl md:text-3xl font-semibold text-[#14261C]">
                  {section.heading}
                </h2>
                <p className="text-[#525E56]">{section.content}</p>
              </section>
            ))}
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#E6DFD1]">
          <Link
            to="/journals"
            className="inline-flex items-center gap-2 bg-[#14261C] text-[#FBF9F5] px-7 py-3.5 rounded-full text-sm font-medium hover:bg-[#1B6B42] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Journals</span>
          </Link>
        </div>

        {/* Related Reading */}
        <aside className="mt-20 pt-12 border-t border-[#E6DFD1]">
          <h2 className="font-serif-display text-3xl font-semibold text-[#14261C] mb-8">
            More from Our Journals
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.id}
                to={item.link}
                className="group bg-[#F3EFE6] border border-[#E6DFD1] rounded-2xl overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#E6DFD1]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[11px] text-[#B88A44] font-medium mb-1">
                    {item.date}
                  </p>
                  <h3 className="font-serif-display text-lg font-semibold text-[#14261C] group-hover:text-[#1B6B42] transition-colors leading-snug">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </article>
  );
}

export default JournalsDetails;
