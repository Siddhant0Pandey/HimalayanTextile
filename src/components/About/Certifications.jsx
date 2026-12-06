import React from "react";
import Reveal from "../common/Reveal";

const certifications = [
  {
    name: "GOTS",
    logo: "/assets/img/gots.png",
    desc: "Global Organic Textile Standard",
  },
  {
    name: "OEKO-TEX®",
    logo: "/assets/img/oeko-tex.png",
    desc: "Standard 100 certified",
  },
  {
    name: "Fair Trade",
    logo: "/assets/img/Fair trade.png",
    desc: "Fair labor practices",
  },
  {
    name: "PETA Vegan",
    logo: "/assets/img/peta-logo.png",
    desc: "Cruelty-free and vegan",
  },
  {
    name: "B Corp",
    logo: "/assets/img/b-corp.png",
    desc: "Certified B Corporation",
  },
];

const Certifications = () => {
  return (
    <section className="py-20 md:py-24 bg-[#14261C] text-[#FBF9F5]">
      <div className="editorial-container">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold mb-3">
              Verified Standards
            </p>
            <h2 className="font-serif-display text-[clamp(2rem,4vw,3.25rem)] font-semibold">
              Our Certifications
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {certifications.map((cert, index) => (
            <Reveal key={cert.name} delay={index * 70}>
              <div className="h-full bg-[#FBF9F5] text-[#18201B] rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-md">
                <img
                  src={cert.logo}
                  alt={cert.name}
                  loading="lazy"
                  className="w-16 h-16 object-contain mb-3"
                />
                <h3 className="font-serif-display text-xl font-semibold text-[#14261C]">
                  {cert.name}
                </h3>
                <p className="text-xs text-[#525E56] mt-1">{cert.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
