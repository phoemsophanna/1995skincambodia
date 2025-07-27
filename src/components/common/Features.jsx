"use client";
import { iconBoxData } from "@/data/features";
import { api } from "@/utlis/config";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function Features({
  parentClass = "flat-spacing-7 flat-iconbox wow fadeInUp",
  features
}) {
  return (
    <section className={parentClass} data-wow-delay="0s">
      <div className="container-fluid">
        <div className="wrap-carousel wrap-mobile">
          <Swiper
            dir="ltr"
            slidesPerView={4}
            spaceBetween={10}
            breakpoints={{
              1200: {
                slidesPerView: 4,
              },
              800: {
                slidesPerView: 3,
              },
              600: {
                slidesPerView: 2,
              },
              0: {
                slidesPerView: 1,
              },
            }}
            className="swiper tf-sw-mobile"
            data-preview={1}
            data-space={15}
            modules={[Pagination]}
            pagination={{ clickable: true, el: ".spd103" }}
          >
            {features?.map((elm, i) => (
              <SwiperSlide key={i} className="swiper-slide">
                <div className="tf-icon-box style-border-line text-center">
                  <div className="icon">
                    <img src={`${api.RESOURCE}${elm.image}`} />
                  </div>
                  <div className="content">
                    <div className="title">{elm.title}</div>
                    <p>{elm.desc}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="sw-dots style-2 sw-pagination-mb justify-content-center spd103" />
        </div>
      </div>
    </section>
  );
}
