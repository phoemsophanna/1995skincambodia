"use client";
import { ProductCard } from "@/components/shopCards/ProductCard";
import { products1 } from "@/data/products";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function Products({ products, title, desc, parentClass = 'flat-spacing-15 pt_0' }) {
	return products?.length > 0 ? (
		<section className={parentClass}>
			<div className="flat-title mb-5" style={{ gap: 0 }}>
				<span className="title h2 line-height-1">{title}</span>
				<p className="sub-title line-height-1_6">{desc}</p>
			</div>
			<div className="hover-sw-nav hover-sw-3">
				<Swiper
					dir="ltr"
					className="swiper tf-sw-product-sell wrap-sw-over"
					slidesPerView={4} // Equivalent to data-preview={4}
					spaceBetween={1} // Equivalent to data-space-lg={30}
					breakpoints={{
						1024: {
							slidesPerView: 4, // Equivalent to data-tablet={3}
						},
						640: {
							slidesPerView: 3, // Equivalent to data-tablet={3}
						},
						0: {
							slidesPerView: 2, // Equivalent to data-mobile={2}
							spaceBetween: 15, // Equivalent to data-space-md={15}
						},
					}}
					modules={[Navigation]}
					navigation={{
						prevEl: ".snbp301",
						nextEl: ".snbn301",
					}}
				>
					{products.map((product, i) => (
						<SwiperSlide key={i} className="swiper-slide">
							<ProductCard product={product} />
						</SwiperSlide>
					))}
				</Swiper>
				<div className="nav-sw nav-next-slider nav-next-product box-icon w_46 round snbp301">
					<span className="icon icon-arrow-left" />
				</div>
				<div className="nav-sw nav-prev-slider nav-prev-product box-icon w_46 round snbn301">
					<span className="icon icon-arrow-right" />
				</div>
			</div>
		</section>
	) : null;
}
