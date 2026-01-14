"use client";
import React, { useEffect, useState } from "react";
import Quantity from "./Quantity";
import { useContextElement } from "@/context/Context";
import Link from "next/link";
import Slider4 from "./sliders/Slider4";
import StickyItem from "./StickyItem";
import { formatCurrency } from "@/utlis/numberFormat";
import { api } from "@/utlis/config";
import dynamic from "next/dynamic";
import toast from "react-hot-toast";
import Tab2 from "./Tab2";
import CountdownComponent from "../common/Countdown";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

export default function Details8({ product }) {
	const [currentColor, setCurrentColor] = useState(null);
	const [currentSize, setCurrentSize] = useState(null);
	const [productSets, setProductSets] = useState([]);
	const [quantity, setQuantity] = useState(1);
	const handleColor = (colorId) => {
		const updatedColor = product?.customPrices?.filter((elm) => elm.colorId == colorId)[0];
		if (updatedColor) {
			setCurrentColor(updatedColor);
		}
	};
	const { addProductToCart, addProductSetsToCart, isAddedToCartProducts, addToWishlist, isAddedtoWishlist, selectedCurrency } = useContextElement();

	const selectColor = (color) => {
		setCurrentColor(color);
		if (color.price > 0) {
			product.price = color.price;
		}
		if (color) {
			product.productQty = color.quantity;
		}
	};

	const changeProductSetQty = (id, selectQty) => {
		if (selectQty >= 0) {
			const item = productSets.filter((elm) => elm.id == id)[0];
			const items = [...productSets];
			const itemIndex = items.indexOf(item);
			item.selectQty = selectQty;
			items[itemIndex] = item;
			const countProductSets = productSets.reduce((prev, cur) => prev + cur.selectQty, 0);
			setQuantity(parseInt(countProductSets / product.minSelect));
			setProductSets(items);
		}
	};

	const addProductSetToCart = () => {
		const selectedProducts = productSets.reduce((prev, cur) => prev + cur.selectQty, 0);
		if (selectedProducts > 0 && selectedProducts % product.minSelect == 0) {
			addProductSetsToCart(
				product.id,
				quantity,
				productSets.filter((elm) => elm.selectQty > 0)
			);
			setProductSets(product.customPrices.map((value) => ({ ...value, selectQty: 0 })));
		} else {
			toast.error(`Please select product set at least one.`);
		}
	};

	useEffect(() => {
		if (product) {
			if (product.isSet) {
				setProductSets(product.customPrices.map((value) => ({ ...value, selectQty: 0 })));
				setQuantity(0);
			} else {
				const selectedColor = product?.customPrices?.length > 0 ? product?.customPrices[0] : null;
				if (selectedColor) {
					selectColor(selectedColor);
				}
			}
		}
	}, [product]);

	return (
		<section className="flat-spacing-1 bg_f3f5f5" style={{ maxWidth: "100vw", overflow: "clip" }}>
			<div className="tf-main-product section-image-zoom">
				<div className="container">
					<div className="row">
						<div className="col-12 d-block d-sm-none">
							<div className="tf-breadcrumb mb-1 mt-3">
								<div className="tf-breadcrumb-wrap py-0 d-flex justify-content-between flex-wrap align-items-center">
									<div className="tf-breadcrumb-list">
										<Link href={`/`} className="text">
											<LangText text="Home" />
										</Link>
										<i className="icon icon-arrow-right" />
										<span className="text">{product.title}</span>
									</div>
								</div>
							</div>
						</div>
						<div className="col-md-6">
							<div className="tf-product-media-wrap sticky-top">
								<div className="thumbs-slider">
									<Slider4 handleColor={handleColor} currentColor={currentColor?.colorId} images={product.images} />
								</div>
							</div>
						</div>
						<div className="col-md-6">
							<div className="tf-product-info-wrap position-relative">
								<div className="tf-zoom-main" />
								<div className="tf-product-info-list other-image-zoom">
									{product?.customPrices?.length > 0 && !product?.isSet ? (
										<div className="tf-product-info-variant-picker d-block d-sm-none" style={{ marginBottom: 0 }}>
											<div className="variant-picker-item">
												<form className="variant-picker-values">
													{product?.customPrices?.map((color) => (
														<React.Fragment key={color.id}>
															<input id={color.id} type="radio" name="color1" readOnly checked={currentColor == color} />
															<label
																onClick={() => selectColor(color)}
																className="hover-tooltip radius-none"
																htmlFor={color.id}
																data-value={color.id}
															>
																<span className={`btn-checkbox square`} style={{ background: `conic-gradient(${color.value} 0deg 360deg)` }} />
																<span className="tooltip">{color.label}</span>
															</label>
														</React.Fragment>
													))}
												</form>
												<div className="variant-picker-label mt-3">
													<LangText text="Color" />:{" "}
													<span className="variant-picker-label-value">
														{currentColor?.label}
														{currentColor?.sku ? ` (${currentColor?.sku})` : ""}
													</span>
												</div>
											</div>
										</div>
									) : null}
									{product?.customPrices?.length > 0 && product?.isSet ? (
										<div className="variant-picker-item d-block d-sm-none">
											<div className="variant-picker-label mb-0">Product Sets:</div>
											<form className="variant-picker-values-set">
												{productSets.map((color) => (
													<React.Fragment key={color.id}>
														<label
															className={"hover-tooltip radius-none" + (color.selectQty > 0 ? " selected" : "")}
															htmlFor={color.id}
															data-value={color.id}
														>
															<span
																onClick={() => (color.selectQty == 0 ? changeProductSetQty(color.id, 1) : null)}
																className={`btn-checkbox square`}
																style={{ background: `conic-gradient(${color.value} 0deg 360deg)`, width: "20px", height: "20px", marginLeft: "8px" }}
															/>
															<span className="variant-detail">
																<span className="sku mt-0">{color.sku}</span>
															</span>
															<div className="wg-quantity small ms-auto">
																<span
																	className="btn-quantity minus-btn"
																	style={{ caretColor: "transparent", userSelect: "none" }}
																	onClick={() => (color.selectQty > 0 ? changeProductSetQty(color.id, color.selectQty - 1) : null)}
																>
																	-
																</span>
																<input
																	type="text"
																	name="number"
																	min={1}
																	value={color.selectQty}
																	onChange={(e) => changeProductSetQty(color.id, e.target.value / 1)}
																/>
																<span
																	className="btn-quantity plus-btn"
																	style={{ caretColor: "transparent", userSelect: "none" }}
																	onClick={() => (color.selectQty < color.quantity ? changeProductSetQty(color.id, color.selectQty + 1) : null)}
																>
																	+
																</span>
															</div>
														</label>
													</React.Fragment>
												))}
											</form>
										</div>
									) : null}
									<div className="tf-breadcrumb mb-3 d-none d-sm-block">
										<div className="tf-breadcrumb-wrap py-0 d-flex justify-content-between flex-wrap align-items-center">
											<div className="tf-breadcrumb-list">
												<Link href={`/`} className="text">
													<LangText text="Home" />
												</Link>
												<i className="icon icon-arrow-right" />
												<span className="text">{product.title}</span>
											</div>
										</div>
									</div>

									<div className="tf-product-info-title">
										<h5>{product.title ? product.title : ""}</h5>
									</div>

									{product?.countDown && (
										<div className="countdown-box">
											<div className="js-countdown">
												{product?.countDown?.titleEnd}: <CountdownComponent targetDate={product?.countDown?.end_date} />
											</div>
										</div>
									)}

									<div className="tf-product-info-price">
										{selectedCurrency?.value === "kh" ? (
											product?.discount ? (
												<>
													<div className="price-on-sale">{formatCurrency((product.price - product.discount) * selectedCurrency.exchangeRate)}៛</div>
													<div className="compare-at-price">{formatCurrency(product.price * selectedCurrency.exchangeRate)}៛</div>
													<div className="badges-on-sale">
														<span>{parseInt((product.discount / product.price) * 100)}</span>% OFF
													</div>
												</>
											) : (
												<div className="price-on-sale">{formatCurrency(product.price * selectedCurrency.exchangeRate)}៛</div>
											)
										) : product?.discount ? (
											<>
												<div className="price-on-sale">${(product.price - product.discount - (product?.countDown ? Number(product.countDown.discount) : 0)).toFixed(2)}</div>
												<div className="compare-at-price">${product.price.toFixed(2)}</div>
												<div className="badges-on-sale">
													<span>{parseInt(((product.discount + (product?.countDown ? Number(product.countDown.discount) : 0)) / product.price) * 100)}</span>% OFF
												</div>
											</>
										) : product?.countDown && Number(product?.countDown?.discount) > 0 ? (
											<>
												<div className="price-on-sale">${(product.price - (product?.countDown ? product.countDown.discount : 0)).toFixed(2)}</div>
												<div className="compare-at-price">${product.price.toFixed(2)}</div>
												<div className="badges-on-sale">
													<span>{parseInt(((product?.countDown ? product.countDown.discount : 0) / product.price) * 100)}</span>% OFF
												</div>
											</>
										) : (
											<div className="price-on-sale">${product.price.toFixed(2)}</div>
										)}
									</div>
									<p className="mb-3 product-desc">{product.overview}</p>
									{product?.tags ? (
										<div className="tf-product-info-badges">
											{product?.tags?.split(",").map((tag, index) => (
												<div className="badges" key={index}>
													{tag}
												</div>
											))}
										</div>
									) : null}
									<div className="tf-product-info-variant-picker">
										<div className="variant-picker-item">
											<div className="variant-picker-label mb-0">
												<LangText text="Product Code" />: <span className="variant-picker-label-value">{product?.productCode}</span>
											</div>
										</div>
										{product?.customPrices?.length > 0 && !product?.isSet ? (
											<div className="variant-picker-item d-none d-sm-block">
												<div className="variant-picker-label">
													<LangText text="Color" />:{" "}
													<span className="variant-picker-label-value">
														{currentColor?.label}
														{currentColor?.sku ? ` (${currentColor?.sku})` : ""}
													</span>
												</div>
												<form className="variant-picker-values">
													{product?.customPrices?.map((color) => (
														<React.Fragment key={color.id}>
															<input id={color.id} type="radio" name="color1" readOnly checked={currentColor == color} />
															<label
																onClick={() => selectColor(color)}
																className="hover-tooltip radius-none"
																htmlFor={color.id}
																data-value={color.id}
															>
																<span className={`btn-checkbox square`} style={{ background: `conic-gradient(${color.value} 0deg 360deg)` }} />
																<span className="tooltip">{color.label}</span>
															</label>
														</React.Fragment>
													))}
												</form>
											</div>
										) : null}

										{product?.customPrices?.length > 0 && product?.isSet ? (
											<div className="variant-picker-item d-none d-sm-block">
												<div className="variant-picker-label mb-0">Product Sets:</div>
												<form className="variant-picker-values-set">
													{productSets.map((color) => (
														<React.Fragment key={color.id}>
															<label
																className={"hover-tooltip radius-none" + (color.selectQty > 0 ? " selected" : "")}
																htmlFor={color.id}
																data-value={color.id}
															>
																<span
																	onClick={() => (color.selectQty == 0 ? changeProductSetQty(color.id, 1) : null)}
																	className={`btn-checkbox square`}
																	style={{
																		background: `conic-gradient(${color.value} 0deg 360deg)`,
																		width: "35px",
																		height: "35px",
																	}}
																/>
																<span className="variant-detail" onClick={() => (color.selectQty == 0 ? changeProductSetQty(color.id, 1) : null)}>
																	<span>{color.label}</span>
																	<span className="sku">{color.sku}</span>
																</span>
																<div className="wg-quantity small">
																	<span
																		className="btn-quantity minus-btn"
																		style={{ caretColor: "transparent", userSelect: "none" }}
																		onClick={() => (color.selectQty > 0 ? changeProductSetQty(color.id, color.selectQty - 1) : null)}
																	>
																		-
																	</span>
																	<input
																		type="text"
																		name="number"
																		min={1}
																		value={color.selectQty}
																		onChange={(e) => changeProductSetQty(color.id, e.target.value / 1)}
																	/>
																	<span
																		className="btn-quantity plus-btn"
																		style={{ caretColor: "transparent", userSelect: "none" }}
																		onClick={() => (color.selectQty < color.quantity ? changeProductSetQty(color.id, color.selectQty + 1) : null)}
																	>
																		+
																	</span>
																</div>
															</label>
														</React.Fragment>
													))}
												</form>
											</div>
										) : null}
										{product?.sizes?.length > 0 ? (
											<div className="variant-picker-item">
												<div className="d-flex justify-content-between align-items-center">
													<div className="variant-picker-label">
														<LangText text="Size" />: <span className="fw-6 variant-picker-label-value">{currentSize?.value}</span>
													</div>
												</div>
												<form className="variant-picker-values">
													{product?.sizes?.map((size) => (
														<React.Fragment key={size.id}>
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
									{!product?.isSet ? (
										<div className="row align-items-end">
											<div className="col-lg-12 mb-3 mb-lg-0">
												<div className="tf-product-info-quantity">
													<div className="quantity-title mb-3">
														<LangText text="Quantity" />: {product?.productQty}
													</div>
													<Quantity setQuantity={setQuantity} bg="#f1f1f1" />
												</div>
											</div>
											<div className="col-lg-12 add-to-cart-style" style={{marginTop: "20px"}}>
												<div className="tf-product-info-buy-button">
													<form onSubmit={(e) => e.preventDefault()} className="">
														<a
															onClick={() => {
																if (product?.productQty >= quantity && quantity > 0) {
																	if (product?.customPrices?.length > 0 && currentColor) {
																		addProductToCart(product.id, quantity ? quantity : 1, currentColor);
																	} else if (product?.customPrices?.length == 0) {
																		addProductToCart(product.id, quantity ? quantity : 1, currentColor);
																	} else {
																		toast.error("Please select color!");
																	}
																} else {
																	toast.error("Stock is not available!");
																}
															}}
															className={
																product?.productQty >= quantity && quantity > 0
																	? "tf-btn btn-fill justify-content-center fw-6 fs-16 flex-grow-1 animate-hover-btn"
																	: "tf-btn btn-fill justify-content-center fw-6 fs-16 flex-grow-1 animate-hover-btn disabled"
															}
														>
															<span>
																{isAddedToCartProducts(product.id) ? <LangText text="Already Added" /> : <LangText text="Add to cart" />} -{" "}
															</span>
															{selectedCurrency?.value == "kh" ? (
																<span className="tf-qty-price">
																	{formatCurrency((product.price - (product.discount + (product?.countDown ? product.countDown.discount : 0))) * quantity * selectedCurrency.exchangeRate)}៛
																</span>
															) : (
																<span className="tf-qty-price">${((product.price - (product.discount + (product?.countDown ? product.countDown.discount : 0))) * quantity).toFixed(2)}</span>
															)}
														</a>
													</form>
												</div>
											</div>
										</div>
									) : (
										<div className="row align-items-end">
											<div className="col-lg-12 mb-3 mb-lg-0">
												<div className="tf-product-info-quantity">
													<div className="quantity-title mb-3">
														<LangText text="Quantity" />:
													</div>
													<div className="wg-quantity" style={{ backgroundColor: "#f1f1f1" }}>
														<span className="btn-quantity minus-btn"></span>
														<input min={1} type="text" onChange={(e) => setQuantity(quantity)} name="number" value={quantity} />
														<span className="btn-quantity plus-btn"></span>
													</div>
												</div>
											</div>
											<div className="col-lg-12 add-to-cart-style" style={{marginTop: "20px"}}>
												<div className="tf-product-info-buy-button">
													<form onSubmit={(e) => e.preventDefault()} className="">
														<a
															onClick={addProductSetToCart}
															className={
																productSets.reduce((prev, cur) => prev + cur.selectQty, 0) > 0 &&
																productSets.reduce((prev, cur) => prev + cur.selectQty, 0) % product.minSelect == 0
																	? "tf-btn btn-fill justify-content-center fw-6 fs-16 flex-grow-1 animate-hover-btn"
																	: "tf-btn btn-fill justify-content-center fw-6 fs-16 flex-grow-1 animate-hover-btn disabled"
															}
														>
															<span>
																<LangText text="Add to cart" /> -{" "}
															</span>
															{selectedCurrency?.value == "kh" ? (
																<span className="tf-qty-price">
																	{formatCurrency((product.price - (product.discount + (product?.countDown ? product.countDown.discount : 0))) * quantity * selectedCurrency.exchangeRate)}៛
																</span>
															) : (
																<span className="tf-qty-price">${((product.price - (product.discount + (product?.countDown ? product.countDown.discount : 0))) * quantity).toFixed(2)}</span>
															)}
														</a>
													</form>
												</div>
											</div>
										</div>
									)}
									<p className="mb-2"><LangText text={"Share product on social"} />:</p>
									<div className="tf-product-info-buy-button">
										{/* <a
											onClick={() => addToWishlist(product.id)}
											className="tf-product-btn-wishlist hover-tooltip box-icon bg_white wishlist btn-icon-action d-inline-flex"
										>
											<span className={`icon icon-heart ${isAddedtoWishlist(product.id) ? "added" : ""}`} />
											<span className="tooltip"> {isAddedtoWishlist(product.id) ? "Already Wishlisted" : "Add to Wishlist"}</span>
											<span className="icon icon-delete" />
										</a>{" "} */}
										<Link
											href={`https://www.facebook.com/sharer/sharer.php?u=${api.APP_URL}/shop/${product?.id}`}
											target="_blank"
											className="tf-product-btn-wishlist hover-tooltip box-icon bg_white wishlist btn-icon-action d-inline-flex"
										>
											<span className={`icon icon-fb`} />
											<span className="icon icon-delete" />
										</Link>{" "}
										<Link
											href={`tg://msg_url?url=${api.APP_URL}/shop/${product?.id}&text=${product?.title}`}
											target="_blank"
											className="tf-product-btn-wishlist hover-tooltip box-icon bg_white wishlist btn-icon-action d-inline-flex"
										>
											<img src="/images/telegram-plane-brands-solid.svg" width={16} height={16} alt="" />
											<span className="icon icon-delete" />
										</Link>
									</div>
									<Tab2
										desc={product?.description}
										additionalInformation={product?.additionalInformation}
										howToUse={product?.howToUse}
										shipping={product?.shipping}
										returnPolicies={product?.returnPolicies}
									/>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<StickyItem />
		</section>
	);
}
