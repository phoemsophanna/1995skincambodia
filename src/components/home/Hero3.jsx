"use client";
import { api } from "@/utlis/config";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function Hero3() {
	const [promotionsets, setPromotionsets] = useState([]);

	// const fetchPromotionSet = async () => {
	// 	await axios
	// 		.request({
	// 			method: "get",
	// 			maxBodyLength: Infinity,
	// 			url: `${api.BASE_URL}/promotionsets`,
	// 			headers: {
	// 				"Content-Type": "application/json",
	// 			},
	// 		})
	// 		.then((res) => {
	// 			setPromotionsets(res.data.data.promotionsets);
	// 		})
	// 		.catch((err) => {
	// 			console.error("Error:", err);
	// 		});
	// };

	// useEffect(() => {
	// 	fetchPromotionSet();
	// }, []);

	return promotionsets.length > 0 ? (
		<section className="flat-spacing-1 pb_0">
			<div className="container">
				<div className="flat-title mb-5" style={{ gap: 0 }}>
					<span className="title h2 line-height-1">PROMOTION SET</span>
				</div>
				<div className="tf-slideshow slider-home-2 slider-effect-fade position-relative">
					<div className="hover-sw-nav hover-sw-3">
						<Swiper
							dir="ltr"
							spaceBetween={0}
							slidesPerView={1}
							loop={true}
							autoplay={{
								delay: 10000,
								disableOnInteraction: false,
							}}
							speed={1000}
							centeredSlides={false}
							modules={[Pagination, Navigation, Autoplay]}
							pagination={{ clickable: true, el: ".sph612" }}
							navigation={{
								prevEl: ".snbp612",
								nextEl: ".snbn612",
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
							{promotionsets.map((slide, index) => (
								<SwiperSlide key={index}>
									<Link href={slide.redirectTo} target={slide.isStaticLink ? '_self' : '_blank'} className="wrap-slider" style={{ marginRight: 0 }}>
										<img
											className="lazyload"
											data-src={`${api.RESOURCE}${slide.image}`}
											src={`${api.RESOURCE}${slide.image}`}
											alt={slide.alt}
											width={2000}
											height={1034}
											style={{ borderRadius: "16px" }}
										/>
										<div className="box-content"></div>
									</Link>
								</SwiperSlide>
							))}
						</Swiper>
						<div className="nav-sw nav-next-slider box-icon w_46 round snbp612">
							<span className="icon icon-arrow-left" />
						</div>
						<div className="nav-sw nav-prev-slider box-icon w_46 round snbn612">
							<span className="icon icon-arrow-right" />
						</div>
					</div>
					<div className="wrap-pagination" style={{ left: "50%", transform: "translateX(-50%)", right: "auto", bottom: "20px" }}>
						<div className="container">
							<div className="sw-dots sph612 line-pagination sw-pagination-slider" />
						</div>
					</div>
				</div>
			</div>
		</section>
	) : (
		<></>
	);
}
