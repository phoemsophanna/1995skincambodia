"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { api } from "@/utlis/config";
import { useSelector } from "react-redux";
import { closeModal } from "@/utlis/closeModal";
import dynamic from "next/dynamic";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

export default function SearchModal() {
	const { lang } = useSelector((state) => state.master);
	const [productList, setProductList] = useState([]);
	const [productRecommend, setProductRecommend] = useState([]);
	const [searching, setSearching] = useState(false);
	const [searchingText, setSearchingText] = useState("");
	const fetchProductRelated = async (text) => {
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/product-search?s=${text}`,
				headers: {
					"Content-Type": "application/json",
				},
			})
			.then((res) => {
				setProductList(res.data.data);
				setSearching(false);
			})
			.catch((err) => {
				console.error("Error:", err);
				setSearching(false);
			});
	};

	const fetchProductRecommend = async () => {
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/product-recommend`,
				headers: {
					"Content-Type": "application/json",
					"Accept-Language": lang,
				},
			})
			.then((res) => {
				setProductRecommend(res.data.data);
			})
			.catch((err) => {
				console.error("Error:", err);
			});
	};

	const onSearchingProduct = (value) => {
		setSearching(true);
		setTimeout(() => {
			setSearchingText(value.target.value);
			setSearching(false);
		}, 2500);
	};

	useEffect(() => {
		if (!searching && searchingText) {
			fetchProductRelated(searchingText);
		} else {
			setProductList([]);
		}
	}, [searching, searchingText]);

  useEffect(() => {
    fetchProductRecommend();
  }, [lang]);

	return (
		<div className="offcanvas offcanvas-bottom canvas-search" id="canvasSearch">
			<div className="canvas-wrapper">
				<header className="tf-search-head">
					<div className="title fw-5">
						<LangText text="Find what you want" />
						<div className="close">
							<span className="icon-close icon-close-popup" aria-label="Close" onClick={() => closeModal("canvasSearch")} />
						</div>
					</div>
					<div className="tf-search-sticky">
						<form onSubmit={(e) => e.preventDefault()} className="tf-mini-search-frm">
							<fieldset className="text">
								<input
									type="text"
									placeholder="Search"
									className=""
									name="text"
									tabIndex={0}
									defaultValue=""
									aria-required="true"
									required
									onChange={(value) => onSearchingProduct(value)}
								/>
							</fieldset>
							{searching ? (
								<button className="" type="button">
									<div className="spinner-border spinner-border-sm text-dark" role="status">
										<span className="visually-hidden">Loading...</span>
									</div>
								</button>
							) : (
								<button className="" type="submit">
									<i className="icon-search" />
								</button>
							)}
						</form>
					</div>
				</header>
				{productList.length > 0 ? (
					<div className="canvas-body p-0">
						<div className="tf-search-content">
							<div className="tf-cart-hide-has-results">
								<div className="tf-col-content">
									<div className="tf-search-hidden-inner">
										{productList.map((product, index) => (
											<div className="tf-loop-item" key={index}>
												<div className="image">
													<Link href={`/shop/${product.id}`} onClick={() => closeModal("canvasSearch")}>
														<img alt={product.imgSrc} src={`${api.RESOURCE}${product.imgSrc}`} width={1005} height={720} />
													</Link>
												</div>
												<div className="content">
													<strong style={{ fontSize: "14px" }}>#{product.productCode}</strong>
													<br />
													<Link href={`/shop/${product.id}`} onClick={() => closeModal("canvasSearch")}>{product.title}</Link> / <Link href={`/shop/${product.id}`} onClick={() => closeModal("canvasSearch")}>{product.titleKm}</Link>
													<div className="tf-product-info-price">
														{product.discount > 0 ? (
															<>
																<div className="price-on-sale fw-6">${(product.price - product.discount).toFixed(2)}</div>
																<div className="compare-at-price">${product.price.toFixed(2)}</div>
															</>
														) : (
															<div className="price fw-6">${product.price.toFixed(2)}</div>
														)}
													</div>
												</div>
											</div>
										))}
									</div>
								</div>
							</div>
						</div>
					</div>
				) : (
					<div className="canvas-body p-0">
						<div className="tf-search-content">
							<div className="tf-cart-hide-has-results">
								{/* <div className="tf-col-quicklink">
									<div className="tf-search-content-title fw-5"><LangText text="Quick link" /></div>
									<ul className="tf-quicklink-list">
										<li className="tf-quicklink-item">
											<Link href={`/shop?filter_by=shop-all`} className="">
												<LangText text="Shop All" />
											</Link>
										</li>
										<li className="tf-quicklink-item">
											<Link href={`/shop?filter_by=bestseller`} className="">
												<LangText text="Beast Seller" />
											</Link>
										</li>
									</ul>
								</div> */}
								{productRecommend.length > 0 ? (
									<div className="tf-col-content">
										<div className="tf-search-content-title fw-5"><LangText text="Need some inspiration?" /></div>
										<div className="tf-search-hidden-inner">
											{productRecommend.map((product, index) => (
												<div className="tf-loop-item" key={index}>
													<div className="image">
														<Link href={`/shop/${product.id}`} onClick={() => closeModal("canvasSearch")}>
															<img alt={product.imgSrc} src={`${api.RESOURCE}${product.imgSrc}`} width={1005} height={720} />
														</Link>
													</div>
													<div className="content">
														<Link href={`/shop/${product.id}`} onClick={() => closeModal("canvasSearch")}>{product.title}</Link>
														<div className="tf-product-info-price">
															{product.discount > 0 ? (
																<>
																	<div className="price-on-sale fw-6">${(product.price - product.discount).toFixed(2)}</div>
																	<div className="compare-at-price">${product.price.toFixed(2)}</div>
																</>
															) : (
																<div className="price fw-6">${product.price.toFixed(2)}</div>
															)}
														</div>
													</div>
												</div>
											))}
										</div>
									</div>
								) : null}
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
