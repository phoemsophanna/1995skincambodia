"use client";
import { api } from "@/utlis/config";
import Link from "next/link";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function Categories2({ collections2, title, desc }) {
	return (
		<section className="flat-spacing-5 pt_0">
			<div className="container-full">
				<div className="flat-title mb-5" style={{ gap: 0 }}>
					<span className="title h2 line-height-1">{title}</span>
					{desc ? <p className="sub-title line-height-1_6">{desc}</p> : null}
				</div>
				<div className="hover-sw-nav" id="explore-category">
					<Swiper
						dir="ltr"
						slidesPerView={4}
						spaceBetween={15}
						breakpoints={{
							0: { slidesPerView: "auto" },
							768: { slidesPerView: 2 },
							992: { slidesPerView: 3 },
							1200: { slidesPerView: 4 },
						}}
						className="tf-sw-collection"
						modules={[Navigation, Pagination, Autoplay]}
						navigation={{
							prevEl: ".snbp299",
							nextEl: ".snbn299",
						}}
						pagination={{ clickable: true, el: ".spd299" }}
					>
						{collections2.map((collection, index) => (
							<SwiperSlide key={index}>
								<div className="collection-item style-2 hover-img">
									<div className="collection-inner">
										<Link
											href={`/shop?category=${collection.id}`} // Directly added href here
											className="collection-image img-style"
										>
											<img
												className="lazyload"
												data-src={`${api.RESOURCE}${collection.image}`}
												alt={collection.title}
												src={`${api.RESOURCE}${collection.image}`}
												width={360}
												height={432}
											/>
										</Link>
										<div className="collection-content">
											<Link
												href={`/shop?category=${collection.id}`} // Directly added href here
												className="tf-btn collection-title hover-icon fs-15 radius-none"
											>
												<span>{collection.title}</span>
												<i className="icon icon-arrow1-top-left" />
											</Link>
										</div>
									</div>
								</div>
							</SwiperSlide>
						))}
					</Swiper>
					<div className="nav-sw nav-next-slider nav-next-collection box-icon w_46 round snbp299">
						<span className="icon icon-arrow-left" />
					</div>
					<div className="nav-sw nav-prev-slider nav-prev-collection box-icon w_46 round snbn299">
						<span className="icon icon-arrow-right" />
					</div>
					<div className="sw-dots style-2 sw-pagination-collection justify-content-center spd299" />
				</div>
			</div>
		</section>
	);
}
