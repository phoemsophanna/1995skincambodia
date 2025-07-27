"use client";
import { api } from "@/utlis/config";
import { useEffect, useState } from "react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function Hero() {
	const [sliders, setSliders] = useState([]);

	const fetchSliders = async () => {
		const responseSlides = await fetch(`${api.BASE_URL}/sliders`, { next: { revalidate: 3000 } }).then((res) => res.json());
		setSliders(responseSlides.data.sliders);
	};

	useEffect(() => {
		fetchSliders();
	}, []);
	return (
		<div className="tf-slideshow slider-women slider-effect-fade position-relative">
			<Swiper
				dir="ltr"
				slidesPerView={1}
				spaceBetween={0}
				centeredSlides={false}
				loop={true}
				autoplay={{ delay: 2000, disableOnInteraction: false }}
				speed={1000}
				className="tf-sw-slideshow"
				modules={[Pagination, Autoplay]}
				pagination={{ clickable: true, el: ".spd300" }}
			>
				{sliders.map((slide, index) => (
					<SwiperSlide key={index}>
						<div className="wrap-slider">
							<img
								className="lazyload"
								data-src={`${api.RESOURCE}${slide.image}`}
								alt={slide.imgAlt}
								src={`${api.RESOURCE}${slide.image}`}
							/>
							<div className="box-content">
								<div className="container"></div>
							</div>
						</div>
					</SwiperSlide>
				))}
			</Swiper>

			<div className="wrap-pagination">
				<div className="container">
					<div className="sw-dots sw-pagination-slider justify-content-center spd300" />
				</div>
			</div>
		</div>
	);
}
