"use client";

import { useState, useEffect } from "react";
import { HiChevronLeft, HiChevronRight, HiX } from "react-icons/hi";

interface PhotoSlot {
  src?: string;
  alt?: string;
  placeholder: string;
}

interface EventGroup {
  id: string;
  title: string;
  photos: [PhotoSlot, PhotoSlot, PhotoSlot, PhotoSlot, PhotoSlot];
}

const EVENT_GROUPS: EventGroup[] = [
  {
    id: "big-impact-awards-2024",
    title: "Big Impact Awards 2024",
    photos: [
      {
        src: "/assets/news-and-media/506aaa113f20f29b75ae6e747611d771.jpg",
        alt: "Big Impact Awards 2024 awarded to Dr. Chandra Sekhar M, Alavi Hospital",
        placeholder: "Event 1 - Main photo",
      },
      { placeholder: "Photo 2" },
      { placeholder: "Photo 3" },
      { placeholder: "Photo 4" },
      { placeholder: "Photo 5" },
    ],
  },
  {
    id: "world-diabetes-day-4k-walkathon",
    title: "World Diabetes Day 4K Walkathon",
    photos: [
      {
        src: "/assets/news-and-media/531e526366af5515bbe5ae2f8a75e3fc.jpg",
        alt: "Alavi Hospitals World Diabetes Day 4K Walkathon starting arch group photo",
        placeholder: "Event 2 - Main photo",
      },
      {
        src: "/assets/news-and-media/3f287e92bde4d897121bc6e7da71e9e7.jpg",
        alt: "Alavi Hospitals team walking during 4K Walkathon",
        placeholder: "Photo 2",
      },
      {
        src: "/assets/news-and-media/53d69cf31e30089dad8e7df37d6bc327.jpg",
        alt: "Alavi Hospitals staff holding World Diabetes Day 4K Walkathon banner",
        placeholder: "Photo 3",
      },
      {
        src: "/assets/news-and-media/0da6ebd9479a32cf98b3c8b8ce4fea1b.jpg",
        alt: "Participants gathered under the tent for World Diabetes Day 4K Walkathon",
        placeholder: "Photo 4",
      },
      {
        src: "/assets/news-and-media/f7ef22de11108ca832c321711877c48a.jpg",
        alt: "Doctors and team with World Diabetes Day Early Action on Diabetes frame",
        placeholder: "Photo 5",
      },
    ],
  },
  {
    id: "free-medical-camp",
    title: "Free Medical Camp",
    photos: [
      { placeholder: "Event 3 - Main photo" },
      { placeholder: "Photo 2" },
      { placeholder: "Photo 3" },
      { placeholder: "Photo 4" },
      { placeholder: "Photo 5" },
    ],
  },
];

export default function EventPhotosSection() {
  const [offsets, setOffsets] = useState<Record<string, number>>({});
  const [lightbox, setLightbox] = useState<{
    eventTitle: string;
    images: { src: string; alt: string }[];
    index: number;
  } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
      } else if (e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index + 1) % prev.images.length }
            : null
        );
      } else if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index:
                  (prev.index - 1 + prev.images.length) % prev.images.length,
              }
            : null
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox]);

  const rotateEventPhotos = (eventId: string, delta: number) => {
    setOffsets((prev) => ({
      ...prev,
      [eventId]: ((prev[eventId] ?? 0) + delta + 5) % 5,
    }));
  };

  const openPhotoLightbox = (event: EventGroup, clickedSlot: PhotoSlot) => {
    if (!clickedSlot.src) return;
    const realImages = event.photos
      .filter((p): p is PhotoSlot & { src: string } => Boolean(p.src))
      .map((p) => ({ src: p.src, alt: p.alt || event.title }));
    const index = realImages.findIndex((img) => img.src === clickedSlot.src);
    setLightbox({
      eventTitle: event.title,
      images: realImages,
      index: index >= 0 ? index : 0,
    });
  };

  return (
    <section className="w-full bg-[#663399] py-16 md:py-20">
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-[120px]">
        {/* Section Header */}
        <div className="text-center max-w-[600px] mx-auto mb-12">
          <h2 className="text-[28px] sm:text-[34px] font-bold text-white leading-tight mb-2">
            Event Photos
          </h2>
          <p className="text-white/90 text-[14px] sm:text-[15px] leading-relaxed">
            Moments from our health camps, awareness programmes, celebrations
            and community events.
          </p>
        </div>

        {/* Event Groups */}
        <div className="space-y-12 md:space-y-14">
          {EVENT_GROUPS.map((event) => {
            const offset = offsets[event.id] ?? 0;
            const orderedPhotos = event.photos.map(
              (_, idx) => event.photos[(idx + offset) % 5]
            );
            const mainPhoto = orderedPhotos[0];
            const sidePhotos = orderedPhotos.slice(1);

            return (
              <div key={event.id}>
                {/* Event Title & Arrows */}
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white text-[18px] sm:text-[21px] font-semibold">
                    {event.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => rotateEventPhotos(event.id, -1)}
                      aria-label={`Previous ${event.title} photos`}
                      className="w-8 h-8 rounded-full border border-white/30 bg-white/10 text-white/80 hover:bg-white hover:text-[#663399] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <HiChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => rotateEventPhotos(event.id, 1)}
                      aria-label={`Next ${event.title} photos`}
                      className="w-8 h-8 rounded-full bg-white text-[#663399] hover:bg-white/90 flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                    >
                      <HiChevronRight size={18} />
                    </button>
                  </div>
                </div>

                {/* 5-Photo Bento Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
                  {/* Left Main Photo */}
                  <div className="lg:col-span-6 h-[240px] sm:h-[300px] lg:h-[340px]">
                    {mainPhoto.src ? (
                      <button
                        type="button"
                        onClick={() => openPhotoLightbox(event, mainPhoto)}
                        className="w-full h-full rounded-[8px] overflow-hidden bg-[#D8CBE8] block cursor-pointer group"
                      >
                        <img
                          src={mainPhoto.src}
                          alt={mainPhoto.alt || event.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </button>
                    ) : (
                      <div className="w-full h-full rounded-[8px] bg-[#D8CBE8] flex items-center justify-center">
                        <span className="text-[#5A4773] text-[13px] font-medium">
                          {mainPhoto.placeholder}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Right 2x2 Grid */}
                  <div className="lg:col-span-6 grid grid-cols-2 gap-3.5 h-[240px] sm:h-[300px] lg:h-[340px]">
                    {sidePhotos.map((slot, idx) =>
                      slot.src ? (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => openPhotoLightbox(event, slot)}
                          className="w-full h-full rounded-[8px] overflow-hidden bg-[#D8CBE8] block cursor-pointer group"
                        >
                          <img
                            src={slot.src}
                            alt={slot.alt || `${event.title} photo ${idx + 2}`}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </button>
                      ) : (
                        <div
                          key={idx}
                          className="w-full h-full rounded-[8px] bg-[#D8CBE8] flex items-center justify-center"
                        >
                          <span className="text-[#5A4773] text-[13px] font-medium">
                            {slot.placeholder}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Photo Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
              <p className="text-[#663399] text-sm sm:text-base font-semibold">
                {lightbox.eventTitle}
              </p>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close photo"
                className="p-1.5 rounded-full text-gray-500 hover:text-[#663399] hover:bg-purple-50 transition-colors cursor-pointer"
              >
                <HiX size={22} />
              </button>
            </div>
            <div className="relative flex-1 overflow-auto bg-[#F8F7FC] p-4 flex items-center justify-center">
              <img
                src={lightbox.images[lightbox.index].src}
                alt={lightbox.images[lightbox.index].alt}
                className="max-h-[74vh] w-auto object-contain rounded-lg"
              />
              {lightbox.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index - 1 + prev.images.length) %
                                prev.images.length,
                            }
                          : null
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-[#663399] shadow-md flex items-center justify-center hover:bg-[#663399] hover:text-white transition-colors cursor-pointer"
                  >
                    <HiChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index + 1) % prev.images.length,
                            }
                          : null
                      )
                    }
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-[#663399] shadow-md flex items-center justify-center hover:bg-[#663399] hover:text-white transition-colors cursor-pointer"
                  >
                    <HiChevronRight size={22} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
