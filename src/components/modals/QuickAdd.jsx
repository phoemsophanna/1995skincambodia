"use client";
import React, { useEffect, useState } from "react";
import Quantity from "../shopDetails/Quantity";
import { useContextElement } from "@/context/Context";
import { allProducts } from "@/data/products";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import axios from "axios";
import { api } from "@/utlis/config";
import { formatCurrency } from "@/utlis/numberFormat";

import dynamic from "next/dynamic";
import toast from "react-hot-toast";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

export default function QuickAdd() {
	const router = useRouter();
	const { quickAddItem, addProductToCart, isAddedToCartProducts, addToWishlist, selectedCurrency } = useContextElement();
	const [item, setItem] = useState(allProducts[0]);
	const { lang } = useSelector((state) => state.master);

	const fetchProduct = async () => {
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/product-detail/${quickAddItem}`,
				headers: {
					"Content-Type": "application/json",
					"Accept-Language": lang,
				},
			})
			.then((res) => {
				const result = res.data.data;
				if (result) {
					result.productQty = result?.quantity + result?.customPrices?.reduce((a,c) => {return a + c.quantity}, 0);
					setItem(result);
				}
			})
			.catch((err) => {
				console.error("Error:", err);
			});
	};

	useEffect(() => {
		fetchProduct();
	}, [quickAddItem]);
	const [currentColor, setCurrentColor] = useState();
	const [currentSize, setCurrentSize] = useState();
	const [qty, setQty] = useState(1);

	const selectColor = (color) => {
		setCurrentColor(color);
		setItem((pre) => ({ ...pre, price: color.price > 0 ? color.price : pre.price, productQty: color ? color.quantity : pre.quantity }));
	};

	return (
		<div className="modal fade modalDemo" id="quick_add">
			<div className="modal-dialog modal-dialog-centered">
				<div className="modal-content">
					<div className="header">
						<span className="icon-close icon-close-popup" data-bs-dismiss="modal" />
					</div>
					{item ? (
						<div className="wrap">
							<div className="tf-product-info-item">
								<div className="image">
									<img alt="image" style={{ objectFit: "contain" }} src={`${api.RESOURCE}${item?.imgSrc}`} width={720} height={1005} />
								</div>
								<div className="content">
									<a onClick={() => router.push(`/shop/${item?.id}`)} href="#" data-bs-dismiss="modal">
										{item?.title}
									</a>
									<div className="tf-product-info-price">
										{selectedCurrency?.value == "kh" ? (
											item?.discount ? (
												<>
													<div className="price-on-sale">{formatCurrency((item.price - item.discount) * selectedCurrency.exchangeRate)}៛</div>
													<div className="compare-at-price">{formatCurrency(item.price * selectedCurrency.exchangeRate)}៛</div>
													<div className="badges-on-sale">
														<span>{parseInt((item.discount / item.price) * 100)}</span>% OFF
													</div>
												</>
											) : (
												<div className="price-on-sale">{formatCurrency(item.price * selectedCurrency.exchangeRate)}៛</div>
											)
										) : item?.discount ? (
											<>
												<div className="price-on-sale">${(item.price - item.discount).toFixed(2)}</div>
												<div className="compare-at-price">${item.price.toFixed(2)}</div>
												<div className="badges-on-sale">
													<span>{parseInt((item.discount / item.price) * 100)}</span>% OFF
												</div>
											</>
										) : (
											<div className="price-on-sale">${item.price.toFixed(2)}</div>
										)}
									</div>
								</div>
							</div>
							<div className="tf-product-info-variant-picker mb_15">
								{item?.customPrices?.length > 0 ? (
									<div className="variant-picker-item">
										<div className="variant-picker-label">
											<LangText text="Color" />:
											<span className="fw-6 variant-picker-label-value">
												{" "}
												{currentColor?.label}
												{currentColor?.sku ? ` (${currentColor?.sku})` : ""}
											</span>
										</div>
										<form className="variant-picker-values">
											{item?.customPrices?.map((color) => (
												<React.Fragment key={color.id}>
													<input type="radio" name="color1" readOnly checked={currentColor == color} />
													<label onClick={() => selectColor(color)} className="hover-tooltip radius-none" htmlFor={color.id} data-value={color.id}>
														<span className={`btn-checkbox square`} style={{ background: `conic-gradient(${color.value} 0deg 360deg)` }} />
														<span className="tooltip">{color.label}</span>
													</label>
												</React.Fragment>
											))}
										</form>
									</div>
								) : null}
								{item?.sizes?.length > 0 ? (
									<div className="variant-picker-item">
										<div className="variant-picker-label">
											<LangText text="Size" />: <span className="fw-6 variant-picker-label-value"> {currentSize?.value}</span>
										</div>
										<form className="variant-picker-values">
											{item?.sizes?.map((size, index) => (
												<React.Fragment key={index}>
													<input type="radio" name="size1" id={size.id} readOnly checked={currentSize == size} />
													<label onClick={() => setCurrentSize(size)} className="style-text" htmlFor={size.id} data-value={size.value}>
														<p>{size.value}</p>
													</label>
												</React.Fragment>
											))}
										</form>
									</div>
								) : null}
							</div>
							<div className="tf-product-info-quantity mb_15">
								<div className="quantity-title fw-6">
									<LangText text="Quantity" />: {item?.productQty}
								</div>
								<Quantity setQuantity={setQty} />
							</div>
							<div className="tf-product-info-buy-button">
								<form onSubmit={(e) => e.preventDefault()} className="">
									<a
										className={`tf-btn btn-fill justify-content-center fw-6 fs-16 flex-grow-1 animate-hover-btn ${item?.productQty >= qty && qty > 0 ? "" : "disabled"}`}
										onClick={() => {
											if (item?.productQty >= qty && qty > 0) {
												if (item?.customPrices?.length > 0 && currentColor) {
													addProductToCart(item.id, qty, currentColor);
												} else if (item?.customPrices?.length == 0) {
													addProductToCart(item.id, qty, null);
												} else {
													toast.error("Please select color!");
												}
											} else {
												toast.error("Stock is not available!");
											}
										}}
									>
										<span>{isAddedToCartProducts(item.id) ? "Already Added - " : "Add to cart - "}</span>
										{selectedCurrency?.value == "kh" ? (
											<span className="tf-qty-price">{formatCurrency(item.price * selectedCurrency.exchangeRate)}៛</span>
										) : (
											<span className="tf-qty-price">${item.price.toFixed(2)}</span>
										)}
									</a>
									{/* <div className="tf-product-btn-wishlist btn-icon-action" onClick={() => addToWishlist(item.id)}>
										<i className="icon-heart" />
										<i className="icon-delete" />
									</div> */}
								</form>
							</div>
						</div>
					) : (
						<LangText text="PRODUCT NOT FOUND" />
					)}
				</div>
			</div>
		</div>
	);
}
