"use client";
import { useEffect, useState } from "react";

const brands = ["Ecomus", "M&H"];
import Slider from "rc-slider";
import { products1 } from "@/data/products";
import axios from "axios";
import { api } from "@/utlis/config";
import { useSelector } from "react-redux";
import { useRouter, useSearchParams } from "next/navigation";

export default function ShopFilter({ setProducts, products = products1, categories, subcategories, productTypes, setProductTypes }) {
	const searchParams = useSearchParams();
	const search = searchParams.get("category");
	const { lang } = useSelector((state) => state.master);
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
				setProducts(res.data.data.products);
				setProductTypes(res.data.data.productTypes);
			})
			.catch((err) => {
				console.error("Error:", err);
			});
	};

	const [selectedCategory, setSelectedCategory] = useState([]);
	const handleSelectCategory = (value) => {
		if (selectedCategory.includes(value)) {
			setSelectedCategory((pre) => [...pre.filter((el) => el != value)]);
		} else {
			setSelectedCategory((pre) => [...pre, value]);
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
	};

	useEffect(() => {
		const categoryIds = selectedCategory.map((value) => value.id).join(",");
		if (search && categoryIds.length <= 0) {
			const categoryId = search.split("-");
			fetchProducts(`?category=${categoryId[0]}`);
		} else {
			fetchProducts(`?category=${categoryIds}`);
		}
	}, [selectedCategory]);
	return (
		<div className="offcanvas offcanvas-start canvas-filter" id="filterShop">
			<div className="canvas-wrapper">
				<header className="canvas-header">
					<div className="filter-icon">
						<span className="icon icon-filter" />
						<span>Filter</span>
					</div>
					<span className="icon-close icon-close-popup" data-bs-dismiss="offcanvas" aria-label="Close" />
				</header>
				<div className="canvas-body">
					<form onSubmit={(e) => e.preventDefault()} action="#" id="facet-filter-form" className="facet-filter-form">
						{categories?.length > 0 ? (
							<div className="widget-facet">
								<div
									className="facet-title"
									data-bs-target="#availability"
									data-bs-toggle="collapse"
									aria-expanded="true"
									aria-controls="availability"
								>
									<span>Product Categories</span>
									<span className="icon icon-arrow-up" />
								</div>
								<div id="availability" className="collapse show">
									<ul className="tf-filter-group current-scrollbar mb_36">
										{categories.map((category) => (
											<li key={category.id} className="list-item d-flex gap-12 align-items-center" onClick={() => handleSelectCategory(category)}>
												<input type="radio" className="tf-check" readOnly checked={selectedCategory.includes(category)} />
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

						{subcategories?.length > 0 ? (
							<div className="widget-facet">
								<div
									className="facet-title"
									data-bs-target="#availability"
									data-bs-toggle="collapse"
									aria-expanded="true"
									aria-controls="availability"
								>
									<span>Product Subcategories</span>
									<span className="icon icon-arrow-up" />
								</div>
								<div id="availability" className="collapse show">
									<ul className="tf-filter-group current-scrollbar mb_36">
										{subcategories.map((category) => (
											<li key={category.id} className="list-item d-flex gap-12 align-items-center" onClick={() => handleSelectCategory(category)}>
												<input type="radio" className="tf-check" readOnly checked={selectedCategory.includes(category)} />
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
									<span>Product Type</span>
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
								<span>Price</span>
								<span className="icon icon-arrow-up" />
							</div>
							<div id="price" className="collapse show">
								<div className="widget-price filter-price">
									<Slider formatLabel={() => ``} range max={22} min={5} defaultValue={price} onChange={(value) => handlePrice(value)} id="slider" />
									<div className="box-title-price">
										<span className="title-price">Price :</span>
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
						Clear Filter
					</a>
				</div>
			</div>
		</div>
	);
}
