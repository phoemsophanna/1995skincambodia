"use client";
import { useEffect, useRef, useState } from "react";
import { Gallery, Item } from "react-photoswipe-gallery";
import { Navigation, Thumbs } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function Slider4({ currentColor = "", handleColor = () => {}, images }) {
	const [thumbsSwiper, setThumbsSwiper] = useState(null);
	const swiperRef = useRef(null);
	const [slideImages, setSlideImages] = useState([]);

	useEffect(() => {
		const filterSlide = images.filter((elm) => elm.dataValue == currentColor);
		if (currentColor && filterSlide.length > 0) {
			setSlideImages(filterSlide);
		} else {
			setSlideImages(images);
		}
		const slideIndex = filterSlide.length > 0 ? (filterSlide[0].id - 1) : 0;		
		swiperRef.current.slideTo(slideIndex);
	}, [currentColor, images]);
	return (
		<>
			{
				slideImages.length > 1 ? (
					<Swiper
						dir="ltr"
						direction="vertical"
						spaceBetween={10}
						slidesPerView={6}
						autoHeight={true}
						className="tf-product-media-thumbs other-image-zoom"
						onSwiper={setThumbsSwiper}
						modules={[Thumbs]}
						breakpoints={{
							0: {
								direction: "horizontal",
							},
							1150: {
								direction: "vertical",
							},
						}}
					>
						{slideImages.map((slide, index) => (
							<SwiperSlide key={index} className="stagger-item">
								{slide.video ? (
									<div className="item position-relative">
										<div className="wrap-btn-viewer style-video">
											<div className="icon">
												<i className="icon-play"></i>
											</div>
										</div>
										<img className="lazyload" data-src={slide.src} alt="image" src={slide.src} width="200" height="250" />
									</div>
								) : (
									<div className="item">
										<img
											className="lazyload"
											data-src={slide.src}
											alt={""}
											src={slide.src} // Optional fallback for non-lazy loading
											width={slide.width}
											height={slide.height}
										/>
									</div>
								)}
							</SwiperSlide>
						))}
					</Swiper>
				) : null
			}
			<Gallery>
				<Swiper
					dir="ltr"
					spaceBetween={10}
					slidesPerView={1}
					navigation={{
						nextEl: ".swiper-button-next",
						prevEl: ".swiper-button-prev",
					}}
					className="tf-product-media-main"
					id="gallery-swiper-started"
					thumbs={{ swiper: thumbsSwiper }}
					modules={[Thumbs, Navigation]}
					onSwiper={(swiper) => (swiperRef.current = swiper)}
				>
					{slideImages.map((slide, index) => (
						<SwiperSlide key={index}>
							{slide.type == "video" ? (
								<div className="item">
									<video playsInline autoPlay muted controls loop src={slide.video} />
								</div>
							) : (
								<Item original={slide.src} thumbnail={slide.src} width={slide.width} height={slide.height}>
									{({ ref, open }) => (
										<a className="item" data-pswp-width={slide.width} data-pswp-height={slide.height} onClick={open}>
											<img
												ref={ref}
												className="tf-image-zoom lazyload"
												data-zoom={slide.src}
												data-src={slide.src}
												alt="image"
												src={slide.src} // Optional fallback for non-lazy loading
												width={slide.width}
												height={slide.height}
											/>
										</a>
									)}
								</Item>
							)}
						</SwiperSlide>
					))}

					{/* Navigation buttons */}
					<div className="swiper-button-next button-style-arrow thumbs-next"></div>
					<div className="swiper-button-prev button-style-arrow thumbs-prev"></div>
				</Swiper>{" "}
			</Gallery>
		</>
	);
}
