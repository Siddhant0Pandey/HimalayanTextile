import React from "react";
import Reveal from "../common/Reveal";

const communityCards = [
  {
    image: "/assets/img/sdg8.jpg",
    title: "Decent Work and Economic Growth",
    description:
      "We empower local populations by providing training and upskilling opportunities, ensuring they are equipped to contribute productively to the economy.",
  },
  {
    image: "/assets/img/sdg5.jpg",
    title: "Gender Equality",
    description:
      "Collaborating with NGOs, we champion women’s empowerment and inclusivity, particularly in underrepresented areas.",
  },
  {
    image: "/assets/img/sdg11.jpg",
    title: "Sustainable Cities and Communities",
    description:
      "By integrating hemp products into our operations, we contribute to cleaner, more sustainable urban development.",
  },
];

export default function ElevatingPeople() {
  return (
    <section className="py-20 md:py-24 bg-[#F3EFE6] border-b border-[#E6DFD1]">
      <div className="editorial-container">
        <Reveal>
          <div className="rounded-3xl bg-[#FBF9F5] border border-[#E6DFD1] p-8 md:p-12 shadow-sm space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold">
                  Social Responsibility
                </p>
                <h2 className="font-serif-display text-[clamp(2rem,4vw,3.25rem)] font-semibold text-[#14261C] leading-tight">
                  Elevating People and Communities
                </h2>
                <p className="text-base md:text-lg text-[#525E56] leading-relaxed">
                  We recognize that sustainability encompasses social
                  responsibility. At Himalayan Textile, we strive to elevate
                  people by creating opportunities, fostering fair wages, and
                  collaborating with NGOs and partners to support minorities and
                  disadvantaged communities.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#E6DFD1] bg-[#E6DFD1]">
                  <img
                    src="/assets/img/elevating.jpg"
                    alt="Elevating communities in Nepal"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {communityCards.map((card) => (
                <div
                  key={card.title}
                  className="bg-[#F3EFE6] border border-[#E6DFD1] rounded-2xl p-6 space-y-4"
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    className="w-16 h-16 rounded-xl object-cover border border-[#E6DFD1]"
                  />
                  <h3 className="font-serif-display text-2xl font-semibold text-[#14261C]">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#525E56] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
