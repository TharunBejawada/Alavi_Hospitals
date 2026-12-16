"use client";

import { useState, useEffect } from "react";
import { HiX, HiChevronLeft, HiChevronRight } from "react-icons/hi";

interface NewsCutting {
  id: string;
  source: string;
  title: string;
  image: string;
}

const NEWS_CUTTINGS: NewsCutting[] = [
  {
    id: "nava-telangana-walkathon",
    source: "Nava Telangana",
    title: "4K walkathon run a success",
    image: "/assets/news-and-media/234195cae99f9b287bba168d8838259c.jpg",
  },
  {
    id: "dhruva-news-walkathon",
    source: "Dhruva News",
    title: "Alavi Hospitals holds World Diabetes Day walkathon in Hyderabad",
    image: "/assets/news-and-media/a0f28cb65d918d6f63d0c55e9b339640.jpg",
  },
  {
    id: "eenadu-medical-camp",
    source: "Eenadu",
    title: "Good response to free medical camp in Adarsh Nagar",
    image: "/assets/news-and-media/b5a5f7a6cc213a533632fbb66a53232f.jpg",
  },
];

export default function NewsCuttingsSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % NEWS_CUTTINGS.length
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + NEWS_CUTTINGS.length) % NEWS_CUTTINGS.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  const activeCutting =
    selectedIndex !== null ? NEWS_CUTTINGS[selectedIndex] : null;

  return (
    <section className="w-full bg-[#FBF9FE] py-16 md:py-20">
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-[120px]">
        {/* Section Header */}
        <div className="text-center max-w-[540px] mx-auto mb-10 md:mb-12">
          <h2 className="text-[28px] sm:text-[34px] font-bold text-[#663399] leading-tight mb-3">
            Alavi Hospitals in the News
          </h2>
          <p className="text-[#4A4A5A] text-[14px] sm:text-[15px] leading-relaxed">
            Newspaper coverage of our hospitals, doctors and community events.
            Click any cutting to read it in full size.
          </p>
        </div>

        {/* 3-Column Cuttings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {NEWS_CUTTINGS.map((cutting, index) => (
            <button
              key={cutting.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="bg-white rounded-[12px] p-4 pb-5 border border-[#EEE8F6] shadow-[0_4px_20px_rgba(102,51,153,0.06)] hover:shadow-[0_12px_30px_rgba(102,51,153,0.14)] hover:-translate-y-1 transition-all duration-300 text-left flex flex-col cursor-pointer group"
            >
              <div className="w-full aspect-[4/4.6] bg-[#FAFAFC] rounded-[8px] border border-gray-100 overflow-hidden mb-4 flex items-center justify-center p-2">
                <img
                  src={cutting.image}
                  alt={`${cutting.source} - ${cutting.title}`}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <span className="text-[#663399] font-semibold text-[13px] mb-1">
                {cutting.source}
              </span>
              <h3 className="text-[#1F2430] font-medium text-[15px] leading-snug">
                {cutting.title}
              </h3>
            </button>
          ))}
        </div>

        {/* View More Cuttings Button */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setSelectedIndex(0)}
            className="px-8 py-2.5 rounded-full border border-[#663399] text-[#663399] font-semibold text-[14px] hover:bg-[#663399] hover:text-white transition-colors duration-200 cursor-pointer"
          >
            View More Cuttings
          </button>
        </div>
      </div>

      {/* Full-Size Cutting Lightbox Modal */}
      {activeCutting && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
              <div>
                <p className="text-[#663399] text-xs font-semibold uppercase tracking-wide">
                  {activeCutting.source}
                </p>
                <p className="text-[#1F2430] text-sm sm:text-base font-semibold">
                  {activeCutting.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close full-size cutting"
                className="p-1.5 rounded-full text-gray-500 hover:text-[#663399] hover:bg-purple-50 transition-colors cursor-pointer"
              >
                <HiX size={22} />
              </button>
            </div>

            {/* Modal Image */}
            <div className="relative flex-1 overflow-auto bg-[#F8F7FC] p-4 flex items-center justify-center">
              <img
                src={activeCutting.image}
                alt={`${activeCutting.source} - ${activeCutting.title}`}
                className="max-h-[72vh] w-auto object-contain rounded-lg shadow-sm"
              />

              {/* Prev / Next Controls */}
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((prev) =>
                    prev === null
                      ? 0
                      : (prev - 1 + NEWS_CUTTINGS.length) % NEWS_CUTTINGS.length
                  )
                }
                aria-label="Previous cutting"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-[#663399] shadow-md flex items-center justify-center hover:bg-[#663399] hover:text-white transition-colors cursor-pointer"
              >
                <HiChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((prev) =>
                    prev === null ? 0 : (prev + 1) % NEWS_CUTTINGS.length
                  )
                }
                aria-label="Next cutting"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-[#663399] shadow-md flex items-center justify-center hover:bg-[#663399] hover:text-white transition-colors cursor-pointer"
              >
                <HiChevronRight size={22} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
