"use client";
import { layouts, sortingOptions } from "@/data/shop";
import ProductGrid from "./ProductGrid";
import { useEffect, useState } from "react";
import Pagination from "../common/Pagination";
import Sorting from "./Sorting";
import { products1 } from "@/data/products";
import { Swiper, SwiperSlide } from "swiper/react";
import Link from "next/link";
import dynamic from "next/dynamic";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

export default function ShopFullwidth({
	defaultProducts = products1,
	categories,
	subcategories,
	productTypes,
	setProductTypes,
	selectedCategories,
	searchBy,
	isLoading,
}) {
	const [gridItems, setGridItems] = useState(4);
	const [products, setProducts] = useState([]);
	const [finalSorted, setFinalSorted] = useState([]);

	useEffect(() => {
		setProducts(defaultProducts);
	}, [defaultProducts]);

	return (
		<>
			<section className="flat-spacing-2 bg_f3f5f5">
				<div className="container">
					<div className="d-md-none d-flex justify-content-center tf-sw-categories">
						<Swiper slidesPerView="auto" spaceBetween={10} className="swiper tf-sw-collection sw-auto wow fadeInUp mb-3 mt-0">
							<SwiperSlide className="swiper-slide">
								<Link
									href={`/shop?filter_by=shop-all`}
									className={`collection-title-v2${selectedCategories.length == 0 && searchBy == "shop-all" ? " active" : ""}`}
								>
									<LangText text="ALL_PRODUCTS" />
								</Link>
							</SwiperSlide>
							{/* <SwiperSlide className="swiper-slide">
								<Link
									href={`/shop?filter_by=new-arrival`}
									className={`collection-title-v2${selectedCategories.length == 0 && searchBy == "new-arrival" ? " active" : ""}`}
								>
									<LangText text="NEW_ARRIVAL" />
								</Link>
							</SwiperSlide> */}
							{/* <SwiperSlide className="swiper-slide">
								<Link
									href={`/shop?filter_by=bestseller`}
									className={`collection-title-v2${selectedCategories.length == 0 && searchBy == "bestseller" ? " active" : ""}`}
								>
									<LangText text="BESTSELLER" />
								</Link>
							</SwiperSlide> */}
							<SwiperSlide className="swiper-slide">
								<Link
									href={`/shop?filter_by=accessories`}
									className={`collection-title-v2${selectedCategories.length == 0 && searchBy == "accessories" ? " active" : ""}`}
								>
									<LangText text="ACCESSORIES" />
								</Link>
							</SwiperSlide>
							<SwiperSlide className="swiper-slide">
								<Link
									href={`/shop?filter_by=promotion`}
									className={`collection-title-v2${selectedCategories.length == 0 && searchBy == "promotion" ? " active" : ""}`}
								>
									<LangText text="PROMOTION" />
								</Link>
							</SwiperSlide>
						</Swiper>
					</div>
					<div className="tf-shop-control grid-3 align-items-center">
						<div className="tf-control-sorting d-flex justify-content-start">
							<div className="tf-dropdown-sort" data-bs-toggle="dropdown">
								<Sorting setFinalSorted={setFinalSorted} products={products} />
							</div>
						</div>
						{/* <div className="tf-control-filter">
							<a href="#filterShop" data-bs-toggle="offcanvas" aria-controls="offcanvasLeft" className="tf-btn-filter">
								<span className="icon icon-filter" />
								<span className="text">Filter</span>
							</a>
						</div> */}
						<div className="d-md-none"></div>
						<div className="d-md-flex d-none justify-content-center tf-sw-categories">
							<Swiper slidesPerView="auto" spaceBetween={10} className="swiper tf-sw-collection sw-auto wow fadeInUp">
								<SwiperSlide className="swiper-slide">
									<Link
										href={`/shop?filter_by=shop-all`}
										className={`collection-title-v2${selectedCategories.length == 0 && searchBy == "shop-all" ? " active" : ""}`}
									>
										<LangText text="ALL_PRODUCTS" />
									</Link>
								</SwiperSlide>
								{/* <SwiperSlide className="swiper-slide">
									<Link
										href={`/shop?filter_by=new-arrival`}
										className={`collection-title-v2${selectedCategories.length == 0 && searchBy == "new-arrival" ? " active" : ""}`}
									>
										<LangText text="NEW_ARRIVAL" />
									</Link>
								</SwiperSlide>
								<SwiperSlide className="swiper-slide">
									<Link
										href={`/shop?filter_by=bestseller`}
										className={`collection-title-v2${selectedCategories.length == 0 && searchBy == "bestseller" ? " active" : ""}`}
									>
										<LangText text="BESTSELLER" />
									</Link>
								</SwiperSlide> */}
								<SwiperSlide className="swiper-slide">
									<Link
										href={`/shop?filter_by=accessories`}
										className={`collection-title-v2${selectedCategories.length == 0 && searchBy == "accessories" ? " active" : ""}`}
									>
										<LangText text="ACCESSORIES" />
									</Link>
								</SwiperSlide>
								<SwiperSlide className="swiper-slide">
									<Link
										href={`/shop?filter_by=promotion`}
										className={`collection-title-v2${selectedCategories.length == 0 && searchBy == "promotion" ? " active" : ""}`}
									>
										<LangText text="PROMOTION" />
									</Link>
								</SwiperSlide>
							</Swiper>
						</div>
						<ul className="tf-control-layout d-flex justify-content-end">
							{layouts.map((layout, index) => (
								<li
									key={index}
									className={`tf-view-layout-switch ${layout.className} ${gridItems == layout.dataValueGrid ? "active" : ""}`}
									onClick={() => setGridItems(layout.dataValueGrid)}
								>
									<div className="item">
										<span className={`icon ${layout.iconClass}`} />
									</div>
								</li>
							))}
						</ul>
					</div>
				</div>
				<div className="wrapper-control-shop container">
					{isLoading ? (
						<></>
						// <div className="text-center">
						// 	<img src="images/loading.gif" alt="" />
						// 	<p className="text-muted">Loading Products...</p>
						// </div>
						
					) : finalSorted.length > 0 ? (
						<ProductGrid allproducts={finalSorted} gridItems={gridItems} />
					) : (
						<div className="text-center">
							<img src="images/not-found-product.gif" alt="" />
							<p className="text-muted">No products found here.</p>
						</div>
					)}
					{/* pagination */}{" "}
					{/* {finalSorted.length ? (
						<ul className="tf-pagination-wrap tf-pagination-list tf-pagination-btn">
							<Pagination />
						</ul>
					) : (
						""
					)} */}
				</div>
			</section>{" "}
		</>
	);
}
