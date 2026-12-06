import React, { useRef, useState } from "react";
import { Pause, Play, Settings2, Hand } from "lucide-react";
import Reveal from "../common/Reveal";

const yarnMethods = [
  {
    id: 1,
    number: "01",
    title: "Machine Spun",
    subtitle: "Industrial efficiency meets consistent quality",
    description:
      "Machine spinning uses advanced technology to transform raw fibers into yarn with perfect consistency. Industrial equipment processes large volumes efficiently, creating uniform yarns ideal for commercial textiles and everyday garments. This method ensures precise tension control and identical thickness throughout, making it perfect for projects requiring consistency.",
    icon: Settings2,
    videoSrc: "/assets/img/yarn/vido2.mp4",
    features: [
      "High production volume",
      "Consistent yarn thickness",
      "Precise tension control",
      "Uniform texture and appearance",
      "Cost-effective for commercial use",
    ],
  },
  {
    id: 2,
    number: "02",
    title: "Hand Spun",
    subtitle: "Traditional craftsmanship with unique character",
    description:
      "Hand spinning is an ancient craft where artisans manually transform fibers into yarn using simple tools like drop spindles or spinning wheels. This traditional method allows for creative control over thickness, texture, and twist, resulting in unique, characterful yarns. Hand-spun yarns have natural variations that add charm and personality to finished projects.",
    icon: Hand,
    videoSrc: "/assets/img/yarn/vide.mp4",
    features: [
      "Unique character and texture",
      "Artisanal quality",
      "Creative control over thickness",
      "Natural variations in twist and density",
      "Connection to traditional craft practices",
    ],
  },
];

export default function Making() {
  const [activeMethod, setActiveMethod] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef(null);

  const current = yarnMethods[activeMethod];
  const Icon = current.icon;

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section className="py-20 md:py-28 bg-[#14261C] text-[#FBF9F5]">
      <div className="editorial-container">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold mb-3">
              Yarn Production Methods
            </p>
            <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-tight mb-4">
              The Art of{" "}
              <span className="italic text-[#B88A44]">Yarn Making</span>
            </h2>
            <p className="text-base md:text-lg text-[#FBF9F5]/80 leading-relaxed">
              Explore the two primary methods of transforming natural fibers into
              beautiful yarn: traditional hand spinning and modern machine
              production.
            </p>
          </div>
        </Reveal>

        {/* Method Tabs */}
        <div className="flex justify-center mb-12">
          <div
            className="inline-flex p-1.5 rounded-full bg-white/8 border border-white/15"
            role="tablist"
            aria-label="Yarn spinning methods"
          >
            {yarnMethods.map((method, idx) => (
              <button
                key={method.id}
                type="button"
                role="tab"
                aria-selected={activeMethod === idx}
                onClick={() => {
                  setActiveMethod(idx);
                  setIsPlaying(true);
                }}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  activeMethod === idx
                    ? "bg-[#FBF9F5] text-[#14261C] shadow-sm"
                    : "text-[#FBF9F5]/75 hover:text-[#FBF9F5]"
                }`}
              >
                {method.title}
              </button>
            ))}
          </div>
        </div>

        {/* Active Method Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-[#B88A44]/40 text-[#B88A44] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <span className="font-mono text-xs text-[#B88A44]">
                  Method {current.number}
                </span>
                <h3 className="font-serif-display text-3xl md:text-4xl font-semibold">
                  {current.title}
                </h3>
              </div>
            </div>

            <p className="text-base text-[#FBF9F5]/80 leading-relaxed">
              {current.description}
            </p>

            <div className="space-y-3 pt-2">
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#B88A44] font-semibold">
                Key Features
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {current.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2.5 text-sm text-[#FBF9F5]/85 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B88A44] shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#0D1912] shadow-2xl">
              <div className="aspect-video relative bg-black">
                <video
                  ref={videoRef}
                  key={current.videoSrc}
                  autoPlay={isPlaying}
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src={current.videoSrc} type="video/mp4" />
                </video>
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0D1912]/80 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                <button
                  type="button"
                  onClick={togglePlayback}
                  aria-label={isPlaying ? "Pause spinning video" : "Play spinning video"}
                  className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0D1912]/80 backdrop-blur-sm text-[#FBF9F5] border border-white/20 text-xs font-medium hover:bg-[#1B6B42] transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  )}
                </button>

                <div className="absolute bottom-5 left-6 right-6">
                  <p className="font-serif-display text-2xl font-semibold text-[#FBF9F5]">
                    {current.title}
                  </p>
                  <p className="text-xs text-[#FBF9F5]/75 mt-0.5">
                    {current.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
