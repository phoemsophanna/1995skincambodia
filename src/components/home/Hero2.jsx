"use client";
import { api } from "@/utlis/config";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function Hero2() {
	const [sliders, setSliders] = useState([]);

	const fetchSliders = async () => {
		const responseSlides = await fetch(`${api.BASE_URL}/sliders`, { next: { revalidate: 3000 } }).then((res) => res.json());
		setSliders(responseSlides.data.sliders);
	};

	useEffect(() => {
		fetchSliders();
	}, []);

	return (
		<div className="tf-slideshow slider-home-2 slider-effect-fade position-relative">
			<div className="hover-sw-nav hover-sw-3">

			<Swiper
				dir="ltr"
				spaceBetween={0}
				slidesPerView={1}
				loop={true}
				autoplay={{
					delay: 2000,
					disableOnInteraction: false,
				}}
				speed={1000}
				centeredSlides={false}
				modules={[Pagination, Navigation]}
				pagination={{ clickable: true, el: ".sph512" }}
				navigation={{
					prevEl: ".snbp512",
					nextEl: ".snbn512",
				}}
				breakpoints={{
					1024: {
						slidesPerView: 1,
					},
					640: {
						slidesPerView: 1,
					},
				}}
				className="tf-sw-slideshow"
			>
				{sliders.map((slide, index) => (
					<SwiperSlide key={index}>
						<div className="wrap-slider">
							<img
								className="lazyload"
								data-src={`${api.RESOURCE}${slide.image}`}
								src={`${api.RESOURCE}${slide.image}`}
								alt={slide.alt}
								width={2000}
								height={1034}
							/>
							<div className="box-content">
								<div className="container">
									<h1 className="fade-item fade-item-1">
										Brow Sculpt <br /> Remastered
									</h1>
									<p className="fade-item fade-item-2">{slide.subtitle}</p>
									<Link href={`/shop?filter_by=shop-all`} className="fade-item fade-item-3 tf-btn btn-fill animate-hover-btn btn-xl radius-3">
										<span>Shop Now</span>
										<i className="icon icon-arrow-right" />
									</Link>
								</div>
							</div>
						</div>
					</SwiperSlide>
				))}
			</Swiper>
			<div className="nav-sw nav-next-slider box-icon w_46 round snbp512">
				<span className="icon icon-arrow-left" />
			</div>
			<div className="nav-sw nav-prev-slider box-icon w_46 round snbn512">
				<span className="icon icon-arrow-right" />
			</div>
			</div>
			<div className="wrap-pagination">
				<div className="container">
					<div className="sw-dots sph512 line-pagination sw-pagination-slider" />
				</div>
			</div>
		</div>
	);
}
