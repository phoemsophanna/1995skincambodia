"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import ShopFullwidth from "./ShopFullwidth";
import Layout from "@/components/layout/Layout";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import { api } from "@/utlis/config";
import { useSelector } from "react-redux";
import Slider from "rc-slider";
import dynamic from "next/dynamic";
const LangText = dynamic(() => import("@/util/LangText"), {ssr: false});

const ShopList = () => {
	const { lang } = useSelector((state) => state.master);
	const searchParams = useSearchParams();
	const search = searchParams.get("category");
	const searchBy = searchParams.get("filter_by");

	const [selectedCategory, setSelectedCategory] = useState(null);
	const [currentCategory, setCurrentCategory] = useState(null);
	const [productList, setProductList] = useState([]);
	const [productTypes, setProductTypes] = useState([]);
	const fetchProducts = async (param) => {
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/product-list${param}`,
				headers: {
					"Content-Type": "application/json",
					"Accept-Language": lang,
				},
			})
			.then((res) => {
				setProductList(res.data.data.products);
				setProductTypes(res.data.data.productTypes);
			})
			.catch((err) => {
				console.error("Error:", err);
			});
	};

	const [categories, setCategories] = useState([]);
	const fetchMasterProduct = async () => {
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/product-master`,
				headers: {
					"Content-Type": "application/json",
					"Accept-Language": lang,
				},
			})
			.then((res) => {
				const results = res.data.data;
				setCategories(results.categories);
			})
			.catch((err) => {
				console.error("Error:", err);
			});
	};

	useEffect(() => {
		fetchMasterProduct();
	}, [lang]);

	const [selectedCategories, setSelectedCategories] = useState([]);
	const [subcategories, setSubcategories] = useState([]);
	const handleSelectCategory = (value) => {
		if (selectedCategories.includes(value)) {
			setSelectedCategories((pre) => [...pre.filter((el) => el != value)]);
		} else {
			setSelectedCategories((pre) => [...pre, value]);
		}
	};
	const [selectedSubCategories, setSelectedSubCategories] = useState([]);
	const handleSelectSubCategory = (value) => {
		if (selectedCategories.includes(value)) {
			setSelectedSubCategories((pre) => [...pre.filter((el) => el != value)]);
		} else {
			setSelectedSubCategories((pre) => [...pre, value]);
		}
	};

	const [price, setPrice] = useState([10, 20]);
	const handlePrice = (value) => {
		setPrice(value);
	};
	const [selectedBrands, setSelectedBrands] = useState([]);
	const handleSelectBrand = (brand) => {
		if (selectedBrands.includes(brand)) {
			setSelectedBrands((pre) => [...pre.filter((el) => el != brand)]);
		} else {
			setSelectedBrands((pre) => [...pre, brand]);
		}
	};

	const clearFilter = () => {
		setPrice([10, 20]);
		setSelectedCategories([]);
		setSubcategories([]);
	};

	useEffect(() => {
		setSelectedCategories([]);
		setSubcategories([]);
		if (search && categories.length > 0) {
			const categoryId = search.split("-");
			handleSelectCategory(categories.find((value) => value.id == categoryId[0]));
		}
	}, [search, categories]);

	useEffect(() => {
		if (selectedCategories.length > 0) {
			const child = [];
			selectedCategories.forEach((category) => {
				category.child?.forEach((item) => {
					child.push(item);
				});
			});
			setSubcategories(child);
			const categoryIds = selectedCategories.map((value) => value.id).join(",");
			fetchProducts(`?category=${categoryIds}`);
		} else {
			setSubcategories([]);
		}
	}, [selectedCategories]);

	useEffect(() => {
		if (searchBy) {
			fetchProducts(`?searchBy=${searchBy}`);
		}
	}, [searchBy]);

	const searchProducts = () => {
		fetchProducts(`?price_from=${price[0]}&price_to=${price[1]}`);
	};

	return (
		<Layout>
			<div className="tf-page-title" style={{backgroundImage: "url('/images/banner-product-list.jpg')"}}>
				<div className="container">
					<div className="heading text-center">{selectedCategory ? currentCategory?.title?.toUpperCase() : "ALL PRODUCTS"}</div>
					<p className="text-center text-2 text_black-2 mt_5">
						Shop through our latest selection of our products.
					</p>
				</div>
			</div>
			{/* <div className="tf-page-title" style={{ background: "none" }}>
				<div className="container-full">
					<div className="heading text-center">
						<span className="main-h2">
							{selectedCategory ? currentCategory?.title?.toUpperCase() : "SHOP ALL"}
							<span className="bage-title">{productList.length}</span>
						</span>
					</div>
					<div className="d-flex justify-content-center" style={{ marginTop: "16px" }}>
						<Swiper
							slidesPerView="auto"
							spaceBetween={10}
							className="swiper tf-sw-collection sw-auto wow fadeInUp row align-items-center justify-content-center"
						>
							<SwiperSlide className="swiper-slide">
								<Link
									href={`/shop?filter_by=shop-all`}
									className={`collection-title-v2${selectedCategories.length == 0 && searchBy == "shop-all" ? " active" : ""}`}
								>
									<LangText text="SHOW ALL" />
								</Link>
							</SwiperSlide>
							<SwiperSlide className="swiper-slide">
								<Link
									href={`/shop?filter_by=bestseller`}
									className={`collection-title-v2${selectedCategories.length == 0 && searchBy == "bestseller" ? " active" : ""}`}
								>
									<LangText text="BESTSELLER" />
								</Link>
							</SwiperSlide>
							{categories.map((category, index) => category.countProducts > 0 ? (
								<SwiperSlide className="swiper-slide" key={index}>
									<Link
										href={`/shop?category=${category.id}-${category.title}`}
										className={`collection-title-v2${
											selectedCategories.includes(category) || search == `${category.id}-${category.title}` ? " active" : ""
										}`}
									>
										{category.title?.toUpperCase()}
									</Link>
								</SwiperSlide>
							) : null)}
						</Swiper>
					</div>
				</div>
			</div> */}
			<ShopFullwidth
				defaultProducts={productList}
				categories={currentCategory ? [] : categories}
				subcategories={currentCategory ? currentCategory.child : []}
				productTypes={productTypes}
				setProductTypes={setProductTypes}
				selectedCategories={selectedCategories}
				searchBy={searchBy}
			/>
			<div className="offcanvas offcanvas-start canvas-filter" id="filterShop">
				<div className="canvas-wrapper">
					<header className="canvas-header">
						<div className="filter-icon">
							<span className="icon icon-filter" />
							<span><LangText text="Filter" /></span>
						</div>
						<span className="icon-close icon-close-popup" data-bs-dismiss="offcanvas" aria-label="Close" />
					</header>
					<div className="canvas-body">
						<form onSubmit={(e) => e.preventDefault()} action="#" id="facet-filter-form" className="facet-filter-form">
							{(currentCategory ? [] : categories)?.length > 0 ? (
								<div className="widget-facet">
									<div
										className="facet-title"
										data-bs-target="#availability"
										data-bs-toggle="collapse"
										aria-expanded="true"
										aria-controls="availability"
									>
										<span><LangText text="Product Categories" /></span>
										<span className="icon icon-arrow-up" />
									</div>
									<div id="availability" className="collapse show">
										<ul className="tf-filter-group current-scrollbar mb_36">
											{categories.map((category) => (
												<li key={category.id} className="list-item d-flex gap-12 align-items-center" onClick={() => handleSelectCategory(category)}>
													<input type="radio" className="tf-check" readOnly checked={selectedCategories.includes(category)} />
													<label className="label">
														<span>{category.title}</span>&nbsp;
														<span>({category.countProducts})</span>
													</label>
												</li>
											))}
										</ul>
									</div>
								</div>
							) : null}

							{subcategories.length > 0 ? (
								<div className="widget-facet">
									<div
										className="facet-title"
										data-bs-target="#availability"
										data-bs-toggle="collapse"
										aria-expanded="true"
										aria-controls="availability"
									>
										<span><LangText text="Product Subcategories" /></span>
										<span className="icon icon-arrow-up" />
									</div>
									<div id="availability" className="collapse show">
										<ul className="tf-filter-group current-scrollbar mb_36">
											{subcategories.map((category) => (
												<li
													key={category.id}
													className="list-item d-flex gap-12 align-items-center"
													onClick={() => handleSelectSubCategory(category)}
												>
													<input type="radio" className="tf-check" readOnly checked={selectedSubCategories.includes(category)} />
													<label className="label">
														<span>{category.title}</span>&nbsp;
														<span>({category.countProducts})</span>
													</label>
												</li>
											))}
										</ul>
									</div>
								</div>
							) : null}
							{productTypes?.length > 0 ? (
								<div className="widget-facet">
									<div className="facet-title" data-bs-target="#brand" data-bs-toggle="collapse" aria-expanded="true" aria-controls="brand">
										<span><LangText text="Product Type" /></span>
										<span className="icon icon-arrow-up" />
									</div>
									<div id="brand" className="collapse show">
										<ul className="tf-filter-group current-scrollbar mb_36">
											{productTypes?.map((brand, index) => (
												<li key={index} className="list-item d-flex gap-12 align-items-center" onClick={() => handleSelectBrand(brand)}>
													<input type="radio" className="tf-check" readOnly checked={selectedBrands.includes(brand)} />
													<label className="label">
														<span>{brand.title}</span>&nbsp;
														<span>({brand.countProducts})</span>
													</label>
												</li>
											))}
										</ul>
									</div>
								</div>
							) : null}

							<div className="widget-facet wrap-price">
								<div className="facet-title" data-bs-target="#price" data-bs-toggle="collapse" aria-expanded="true" aria-controls="price">
									<span><LangText text="Price" /></span>
									<span className="icon icon-arrow-up" />
								</div>
								<div id="price" className="collapse show">
									<div className="widget-price filter-price">
										<Slider
											formatLabel={() => ``}
											range
											max={22}
											min={5}
											defaultValue={price}
											onChange={(value) => handlePrice(value)}
											onChangeComplete={() => searchProducts()}
											id="slider"
										/>
										<div className="box-title-price">
											<span className="title-price"><LangText text="Price" /> :</span>
											<div className="caption-price">
												<div>
													<span>$</span>
													<span className="min-price">{price[0]}</span>
												</div>
												<span>-</span>
												<div>
													<span>$</span>
													<span className="max-price">{price[1]}</span>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</form>
						<div className="mt-5"></div>
						<a className="tf-btn style-2 btn-fill rounded animate-hover-btn" onClick={clearFilter}>
							<LangText text="Clear Filter" />
						</a>
					</div>
				</div>
			</div>
		</Layout>
	);
};

export default ShopList;
