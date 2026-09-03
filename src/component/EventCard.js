import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { EffectFade, Autoplay, Pagination, Navigation } from "swiper/modules";
import SafeImage from "./SafeImage";

// One outreach event: title, quick-scan meta pills (date, attendance,
// topic) pulled out of the narrative text, the description, and a photo
// gallery contained in the same rounded card.
const EventCard = ({ title, meta = [], children, images = [] }) => (
  <div className="bg-white rounded-3xl ring-1 ring-black/5 p-6 md:p-8">
    <h2 className="font-display text-brand-ink text-[22px] md:text-[28px] mb-3">
      {title}
    </h2>
    {meta.length > 0 && (
      <div className="flex flex-wrap gap-2 mb-5">
        {meta.map((m) => (
          <span
            key={m}
            className="text-[12px] uppercase tracking-wide font-semibold text-brand-magenta-dark bg-brand-magenta-light rounded-full px-3 py-1"
          >
            {m}
          </span>
        ))}
      </div>
    )}
    <p className="text-gray-600 text-[14.5px] md:text-[15px] leading-relaxed mb-6">
      {children}
    </p>
    {images.length > 0 && (
      <Swiper
        slidesPerView={3}
        centeredSlides={true}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[EffectFade, Autoplay, Pagination, Navigation]}
        className="mySwiper w-full h-[200px] rounded-2xl overflow-hidden"
      >
        {images.map((src) => (
          <SwiperSlide key={src}>
            <SafeImage
              src={src}
              alt=""
              tone="magenta"
              className="h-full w-full object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    )}
  </div>
);

export default EventCard;
