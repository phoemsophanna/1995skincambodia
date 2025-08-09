import React from "react";

import CountdownComponent from "@/components/common/Countdown";
import Link from "next/link";
export default function BannerCountdown() {
  return (
    <>
      <section className="tf-hero-image-liquid">
        <img
          className="lazyload"
          data-src="/images/slider/banner-countdown.jpg"
          alt="img-banner"
          loading="lazy"
          src="/images/slider/banner-countdown.jpg"
          width={1800}
          height={775}
        />
        <div className="box-content">
          <div className="container wow fadeInUp" data-wow-delay="0s">
            <h2 className="heading">GET <span>30%</span> OFF</h2>
            <p>Sun Essence</p>
            <div className="tf-countdown">
              {/* style-rectangle */}
              {/* <div className="js-countdown">
                <CountdownComponent fullLabel={true} />
              </div> */}
            </div>
            <Link
              href={`/shop/35`}
              className="tf-btn btn-fill btn-md animate-hover-btn radius-3"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </section>
      <section className="tf-hero-image-liquid right">
        <img
          className="lazyload"
          data-src="/images/slider/banner-countdown.jpg"
          alt="img-banner"
          loading="lazy"
          src="/images/slider/banner-countdown.jpg"
          width={1800}
          height={775}
        />
        <div className="box-content" style={{textAlign: 'right'}}>
          <div className="container wow fadeInUp" data-wow-delay="0s">
            <h2 className="heading">GET <span>30%</span> OFF</h2>
            <p>Sun Essence</p>
            <Link
              href={`/shop/35`}
              className="tf-btn btn-fill btn-md animate-hover-btn radius-3"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
