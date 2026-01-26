
import React, { useEffect, useState } from "react";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { ProductCard } from "../shopCards/ProductCard";

export default function Bestseller({ products, title, desc, parentClass = 'flat-spacing-15 pt_0' }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
		setIsMobile(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent));
	}, []);
  
  return (
    <section className="flat-spacing-1 product-bestseller bg_f3f5f5">
      <div className="container">
        <div className="flat-title flex-row justify-content-between px-0">
          <span className="title title h2 line-height-1 wow fadeInUp" data-wow-delay="0s">
            {title}
          </span>
          <div className="box-sw-navigation">
            <div className="nav-sw square nav-next-slider nav-next-product snbp114">
              <span className="icon icon-arrow1-left" />
            </div>
            <div className="nav-sw square nav-prev-slider nav-prev-product snbn114">
              <span className="icon icon-arrow1-right" />
            </div>
          </div>
        </div>
        <div className="hover-sw-nav hover-sw-2">
          {
            isMobile ? (
              <div className="row">
                {products.map((product, i) => (
                  <div className="col-6">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <>
                <Swiper
                  dir="ltr"
                  className="swiper tf-sw-product-sell wrap-sw-over"
                  slidesPerView={4} // Equivalent to data-preview={4}
                  spaceBetween={30} // Equivalent to data-space-lg={30}
                  breakpoints={{
                    1024: {
                      slidesPerView: 4, // Equivalent to data-tablet={3}
                    },
                    640: {
                      slidesPerView: 4, // Equivalent to data-tablet={3}
                    },
                    0: {
                      slidesPerView: 2, // Equivalent to data-mobile={2}
                      spaceBetween: 15, // Equivalent to data-space-md={15}
                    },
                  }}
                  modules={[Navigation]}
                  navigation={{
                    prevEl: ".snbp114",
                    nextEl: ".snbn114",
                  }}
                >
                  {products.map((product, i) => (
                    <SwiperSlide key={i} className="swiper-slide">
                      <ProductCard product={product} />
                    </SwiperSlide>
                  ))}
                </Swiper>
                {
                  products?.length >= 5 ? (
                    <>
                      <div className="nav-sw nav-next-slider nav-next-product box-icon w_46 round snbp114">
                        <span className="icon icon-arrow-left" />
                      </div>
                      <div className="nav-sw nav-prev-slider nav-prev-product box-icon w_46 round snbn114">
                        <span className="icon icon-arrow-right" />
                      </div>
                    </>
                  ) : ""
                }
              </>
            )
          }
        </div>
      </div>
    </section>
  );
}
