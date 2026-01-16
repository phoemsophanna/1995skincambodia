"use client";
import { galleryImages } from "@/data/gallery";
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import ReactPlayer from "react-player";
import { Pagination } from "swiper/modules";
import HoverVideoPlayer from "react-hover-video-player";
import { api } from "@/utlis/config";
import Link from "next/link";
import IPhoneAutoPlayVideo from "./IPhoneAutoPlayVideo";
import FbReelEmbed from "./FbReelEmbed";
export default function ShopGram({ title, desc, feedbacks, parentClass = "flat-spacing-1 pt_0", }) {
	const [isMobile, setIsMobile] = useState(false);

	useEffect(() => {
		setIsMobile(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent));
	}, []);

	return (
		<section className={parentClass}>
			<div className="container">
				<div className="flat-title mb-5" style={{ gap: 0 }}>
					<span className="title h2 line-height-1">{title}</span>
					<p className="sub-title line-height-1_6">{desc}</p>
				</div>
				<div className="wrap-shop-gram" id="community-video">
					<Swiper
						dir="ltr"
						spaceBetween={10} // Corresponds to data-space-lg and data-space-md
						slidesPerView={5} // Corresponds to data-preview
						breakpoints={{
							1200: { slidesPerView: 5, pagination: { clickable: true, el: ".spd304" } }, // Corresponds to data-tablet
							1000: { slidesPerView: 4, pagination: { clickable: true, el: ".spd304" } }, // Corresponds to data-tablet
							768: { slidesPerView: 3, pagination: { clickable: true, el: ".spd304" } }, // Corresponds to data-tablet
							640: { slidesPerView: 2, pagination: { clickable: true, el: ".spd304" } }, // Corresponds to data-mobile
							0: { slidesPerView: "auto", pagination: false  }, // Corresponds to data-mobile
						}}
						className="swiper tf-sw-shop-gallery"
						modules={[Pagination]}
						pagination={{ clickable: true, el: ".spd304" }}
					>
						{feedbacks?.map((image, index) => (
							<SwiperSlide key={index} className="customer-feedback-item">
								{
									isMobile ? (
										// <video
										// 	src={`${api.RESOURCE}${image.videoSrc}`}
										// 	muted
										// 	autoPlay
										// 	playsInline
										// 	webkit-playsinline="true"
										// 	preload="auto"
										// 	controls={false}
										// 	className="video-hover-mobile"
										// 	onLoadedMetadata={(e) => {
										// 		e.target.play().catch(() => {});
										// 	}}
										// 	onClick={(e) => {
										// 		e.target.play();
										// 	}}
										// 	style={{
										// 		width: "100%",
										// 		height: "370.97px",
										// 		borderRadius: "30px",
										// 		objectFit: "cover",
										// 	}}
										// />
										<IPhoneAutoPlayVideo videoSrc={`${api.RESOURCE}${image.videoSrc}`} borderRadius={"30px"} />
									) : (
										<>
											{
												image.videoSrc ? (
													<HoverVideoPlayer
														className="video-hover"
														style={{
															overflow: "hidden",
															height: "370.97px",
															width: "100%",
															cursor: "pointer",
															borderRadius: '30px'
														}}
														pausedOverlay={
															image.image ? (
																<img
																	src={`${api.RESOURCE}${image.image}`}
																	alt={image.image}
																	style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover" }}
																/>
															) : null
														}
														videoSrc={`${api.RESOURCE}${image.videoSrc}`}
														muted
														playsInline
														restartOnPaused
													/>
												) : (
													<FbReelEmbed url={image.linkVideo} />
												)
											}
										</>
									)
								}
								
								{/*  */}
								{image.linkTo ? <Link href={image.linkTo} target="_blank" className="btn-light">View More</Link> : null}
							</SwiperSlide>
						))}
					</Swiper>
					<div className="sw-dots sw-pagination-gallery justify-content-center spd304" />
				</div>
			</div>
		</section>
	);
}
