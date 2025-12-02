"use client";
import { api } from "@/utlis/config";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Pagination } from "swiper/modules";
import { SwiperSlide, Swiper } from "swiper/react";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

export default function Collections({ products, title, desc }) {
	return (
		<section className="flat-spacing-1 bg_fff8f4">
			<div className="container">
				<div className="flat-title mb-5" style={{ gap: 0 }}>
					<span className="title h2 line-height-1">{title}</span>
					<p className="sub-title line-height-1_6">{desc}</p>
				</div>
				{products?.length > 4 ? (
					<div className="product-promotion">
						<Swiper
							dir="ltr"
							spaceBetween={10} // Corresponds to data-space-lg and data-space-md
							slidesPerView={4} // Corresponds to data-preview
							breakpoints={{
								1000: { slidesPerView: 4, pagination: { clickable: true, el: ".spd704" } }, // Corresponds to data-tablet
								768: { slidesPerView: 3, pagination: { clickable: true, el: ".spd704" } }, // Corresponds to data-tablet
								640: { slidesPerView: 2, pagination: { clickable: true, el: ".spd704" } }, // Corresponds to data-mobile
								0: { slidesPerView: 2, pagination: { clickable: true, el: ".spd704" } }, // Corresponds to data-mobile
							}}
							className="swiper tf-sw-shop-gallery"
							modules={[Pagination]}
							pagination={{ clickable: true, el: ".spd704" }}
						>
							{products?.map((product, index) => (
								<SwiperSlide key={index}>
									<div className="collection-item-v4 st-lg style-2 hover-img">
										<div className="collection-inner">
											<Link href={`${product.redirectTo ? product.redirectTo : "#"}`} className="collection-image img-style ceramic-collection o-hidden">
												{/* <img
													className="lazyload"
													data-src={`${api.RESOURCE}${product.promotionThumb}`}
													alt={product.promotionHeadText}
													src={`${api.RESOURCE}${product.promotionThumb}`}
													width={800}
													height={584}
												/> */}
												<img
													className="lazyload"
													data-src={`${api.RESOURCE}${product.image}`}
													alt={product.image}
													src={`${api.RESOURCE}${product.image}`}
													width={800}
													height={584}
												/>
											</Link>
											{/* <div className="collection-content wow fadeInUp" data-wow-delay="0s">
												<h5 className="heading" dangerouslySetInnerHTML={{ __html: product.promotionHeadText }}></h5>
												<p className="subtext">{product.title}</p>
												<Link href={`/shop/${product.id}`} className="fade-item fade-item-3 tf-btn btn-fill animate-hover-btn btn-xl radius-3">
													<span>
														<LangText text="Shop now" />
													</span>
												</Link>
											</div> */}
										</div>
									</div>
								</SwiperSlide>
							))}
						</Swiper>
						<div className="sw-dots sw-pagination-gallery justify-content-center spd704" />
					</div>
				) : (
					<div className="row">
						{products.map((product, index) => (
							<div key={index} className={`col-md-${12 / products.length} mt-md-0 mt-3`}>
								<div className="collection-item-v4 st-lg style-2 hover-img" id={index > 0 ? "is_margin" : ""}>
									<div className="collection-inner">
										<Link href={`${product.redirectTo ? product.redirectTo : "#"}`} className="collection-image img-style ceramic-collection o-hidden">
											{/* <img
												className="lazyload"
												data-src={`${api.RESOURCE}${product.promotionThumb}`}
												alt={product.promotionHeadText}
												src={`${api.RESOURCE}${product.promotionThumb}`}
												width={800}
												height={584}
											/> */}
											<img
												className="lazyload"
												data-src={`${api.RESOURCE}${product.image}`}
												alt={product.image}
												src={`${api.RESOURCE}${product.image}`}
												width={800}
												height={584}
											/>
										</Link>
										{/* <div className="collection-content wow fadeInUp" data-wow-delay="0s">
											<h5 className="heading" dangerouslySetInnerHTML={{ __html: product.promotionHeadText }}></h5>
											<p className="subtext">{product.title}</p>
											<Link href={`/shop/${product.id}`} className="fade-item fade-item-3 tf-btn btn-fill animate-hover-btn btn-xl radius-3">
												<span>
													<LangText text="Shop now" />
												</span>
											</Link>
										</div> */}
									</div>
								</div>
							</div>
						))}
					</div>
				)}
			</div>
		</section>
	);
}
