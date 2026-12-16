import type { Metadata } from "next";
import NewsCuttingsSection from "../../components/news-media/NewsCuttingsSection";
import EventPhotosSection from "../../components/news-media/EventPhotosSection";

export const metadata: Metadata = {
  title: "News, Media & Gallery | Alavi Hospitals IDPL, Hyderabad",
  description:
    "See Alavi Hospitals in the newspapers and browse photos from our health camps, awareness programmes and community events.",
};

export default function NewsMediaPage() {
  return (
    <div className="min-h-screen bg-white font-['Inter']">
      {/* --- 1. HERO SECTION --- */}
      <section className="w-full bg-[#663399] py-12 md:py-16 lg:py-[72px] overflow-hidden">
        <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-[120px] flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">
          {/* Left Content */}
          <div className="w-full lg:w-[46%] max-w-[490px] flex flex-col items-start">
            <div className="inline-flex items-center justify-center bg-white text-[#663399] font-semibold text-[18px] sm:text-[21px] px-7 py-2.5 rounded-full shadow-sm mb-5">
              News, Media &amp; Gallery
            </div>
            <p className="text-white text-[15px] sm:text-[17px] leading-[1.6] font-normal">
              See Alavi Hospitals in the newspapers and browse photos from our
              health camps, awareness programmes and community events.
            </p>
          </div>

          {/* Right Photo Collage */}
          <div className="w-full lg:w-[52%] flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[480px] sm:max-w-[520px] h-[270px] sm:h-[320px]">
              {/* Newspaper Clipping (Left) */}
              <div className="absolute left-0 sm:left-2 top-3 w-[44%] h-[240px] sm:h-[285px] -rotate-[2.5deg] z-10 border-[5px] border-white rounded-[10px] shadow-[0_12px_30px_rgba(0,0,0,0.28)] overflow-hidden bg-white">
                <img
                  src="/assets/news-and-media/234195cae99f9b287bba168d8838259c.jpg"
                  alt="Alavi Hospitals 4K Walkathon newspaper coverage in Nava Telangana"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Tent Group Photo (Top Right) */}
              <div className="absolute right-0 sm:right-1 top-0 w-[56%] h-[142px] sm:h-[168px] rotate-[2.5deg] z-20 border-[5px] border-white rounded-[10px] shadow-[0_12px_30px_rgba(0,0,0,0.28)] overflow-hidden bg-white">
                <img
                  src="/assets/news-and-media/0da6ebd9479a32cf98b3c8b8ce4fea1b.jpg"
                  alt="Alavi Hospitals World Diabetes Day 4K Walkathon team gathering"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Walkathon Road Photo (Bottom Right) */}
              <div className="absolute right-4 sm:right-6 bottom-0 w-[54%] h-[132px] sm:h-[156px] -rotate-[1.5deg] z-30 border-[5px] border-white rounded-[10px] shadow-[0_14px_32px_rgba(0,0,0,0.32)] overflow-hidden bg-white">
                <img
                  src="/assets/news-and-media/3f287e92bde4d897121bc6e7da71e9e7.jpg"
                  alt="Alavi Hospitals staff and participants during 4K Walkathon"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- 2. ALAVI HOSPITALS IN THE NEWS --- */}
      <NewsCuttingsSection />

      {/* --- 3. EVENT PHOTOS --- */}
      <EventPhotosSection />
    </div>
  );
}
