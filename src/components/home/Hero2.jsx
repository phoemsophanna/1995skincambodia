"use client";
import { api } from "@/utlis/config";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import ReactPlayer from "react-player";
import { useSelector } from "react-redux";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import IPhoneAutoPlayVideo from "./IPhoneAutoPlayVideo";

export default function Hero2() {
	const [sliders, setSliders] = useState([]);
	const { lang } = useSelector((state) => state.master);
	const [activeIndex, setActiveIndex] = useState(0);

	const [isMobile, setIsMobile] = useState(false);
	
	useEffect(() => {
		setIsMobile(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent));
	}, []);

	const fetchSliders = async () => {
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/sliders`,
				headers: {
					"Content-Type": "application/json",
					"Accept-Language": lang,
				},
			})
			.then((res) => {
				setSliders(res.data.data.sliders);
			})
			.catch((err) => {
				console.error("Error:", err);
			});
	};

	useEffect(() => {
		fetchSliders();
	}, [lang]);

	return (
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
					onSlideChange={swiper => setActiveIndex(swiper.realIndex)}
					onSwiper={swiper => setActiveIndex(swiper.realIndex)}
					className="tf-sw-slideshow"
				>
					{sliders.map((slide, index) => (
						<SwiperSlide key={index}>
							<div className="wrap-slider">
								{
									slide.image && slide.image.includes('.mp4') ? (
										<>
											{
												isMobile ? (
													// <ReactPlayer
													// 	src={`${api.RESOURCE}${slide.image}`}
													// 	width="100%"
													// 	height="100vh"
													// 	controls={false}
													// 	muted={true}
													// 	playing={true}
													// 	autoplay
													// 	playsInline
													// 	loop
													// 	config={{
													// 		file: {
													// 		attributes: {
													// 			playsInline: true,
													// 			preload: "auto",
													// 		},
													// 		},
													// 	}}
													// />
													<video
														ref={(el) => {
															if (el) {
															el.muted = true;
															el.playsInline = true;
															el.loop = true;
															el.setAttribute('webkit-playsinline', 'true');
															el.play().catch(() => {
																setTimeout(() => el.play().catch(() => {}), 300);
															});
															}
														}}
														src={`${api.RESOURCE}${slide.image}`}
														autoPlay
														muted
														playsInline
														loop
														controls={false}
														style={{
															width: '100%',
															height: '100vh',
															objectFit: 'cover'
														}}
													/>
												) : (
													<ReactPlayer
														src={`${api.RESOURCE}${slide.image}`}
														width="100%"
														height="100vh"
														controls={false}
														muted={true}
														playing={activeIndex == index}
														playsInline
														loop
														config={{
															file: {
															attributes: {
																playsInline: true,
																preload: "auto",
															},
															},
														}}
													/>
												)
											}
										</>
									) : (
										<img
											className="lazyload"
											data-src={`${api.RESOURCE}${slide.image}`}
											src={`${api.RESOURCE}${slide.image}`}
											alt={slide.alt}
											width="100%"
											height="100vh"
										/>
									)
								}
								{/* <div className="box-content">
									<div className="container">
										<h1 className="fade-item fade-item-1" dangerouslySetInnerHTML={{ __html: slide.title }}></h1>
										<p className="fade-item fade-item-2">{slide.subtitle}</p>
										{slide.redirectTo ? (
											<Link
												href={slide.redirectTo}
												target={slide.isStaticLink ? `_self` : `_blank`}
												className="fade-item fade-item-3 tf-btn btn-fill animate-hover-btn btn-xl radius-3"
											>
												<span>{slide.redirectLabel}</span>
												<i className="icon icon-arrow-right" />
											</Link>
										) : null}
									</div>
								</div> */}
							</div>
						</SwiperSlide>
					))}
				</Swiper>
				<div className="nav-sw nav-next-slider box-icon w_50 round snbp512">
					<span className="icon icon-arrow-left" />
				</div>
				<div className="nav-sw nav-prev-slider box-icon w_50 round snbn512">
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
