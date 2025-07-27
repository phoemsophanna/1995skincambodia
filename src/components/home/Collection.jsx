import Link from "next/link";
import React from "react";

export default function Collection() {
  return (
    <section className="flat-spacing-1">
      <div className="container">
        <div className="tf-grid-layout md-col-2 tf-img-with-text">
          <div className="tf-image-wrap wow fadeInUp" data-wow-delay="0s">
            <img
              className="lazyload"
              data-src="/images/collections/collection-25.jpg"
              alt="collection-img"
              src="/images/collections/collection-25.jpg"
              width="800"
              height="885"
            />
          </div>
          <div className="tf-content-wrap wow fadeInUp" data-wow-delay="0s">
            <span className="sub-heading text-uppercase fw-7">
              HOT SALE 30% OFF
            </span>
            <div className="heading">
              Hailey <br />
              Sun Essence
            </div>
            <p className="description">
              Protect Your Skin Don't Forget To Wear Your Sunscreen
            </p>
            <Link
              href={`/product-detail/2`}
              className="tf-btn style-2 btn-fill radius-3 animate-hover-btn"
            >
              SHOP NOW
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
