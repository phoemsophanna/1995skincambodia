"use client";
import { useContextElement } from "@/context/Context";
import { api } from "@/utlis/config";
import { formatCurrency } from "@/utlis/numberFormat";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import dynamic from "next/dynamic";
import { setAfterLoginRegister } from "@/features/masterSlice";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

export default function ShopCart() {
	const router = useRouter();
	const dispatch = useDispatch();
	const [promotionPrice, setPromotionPrice] = useState(0.0);
	const [promotion, setPromotion] = useState(null);
	const { cartProducts, totalPrice, setCartProducts, selectedCurrency, user } = useContextElement();
	const { freeDeliveryCharge, deliveryNote, deliveryNoteZero, textViewCart, textLoginViewCart } = useSelector((state) => state.master);
	const setQuantity = (id, quantity, color) => {
		if (quantity >= 1) {
			const item = cartProducts.filter((elm) => elm.id == id && elm.color == color)[0];
			const items = [...cartProducts];
			const itemIndex = items.indexOf(item);
			item.quantity = quantity;
			items[itemIndex] = item;
			setCartProducts(items);
		}
	};

	const removeItem = (id, color) => {
		setCartProducts((pre) => {
			const items = pre.filter((elm) => (elm.id == id ? (elm.color ? (elm.color == color ? false : true) : false) : true));
			return [...items];
		});
	};

	const removeItemSet = (id, productSet) => {
		setCartProducts((pre) => {
			const items = pre.filter((elm) => (elm.id == id ? (elm.productSet ? (elm.productSet == productSet ? false : true) : false) : true));
			return [...items];
		});
	};

	const linkTo = (href) => {
		router.push(href);
	};

	useEffect(() => {
		const productQty = cartProducts?.reduce((ac, c) => ac + c.quantity, 0);
		if (productQty > 0) {
			checkPromotion(productQty);
		}
	}, [cartProducts, totalPrice]);

	const checkPromotion = async (qty) => {
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/pcqty/${qty}`,
				headers: {
					"Content-Type": "application/json",
				},
			})
			.then((res) => {
				const pL = res.data.result;
				setPromotionPrice(pL ? (pL.discountPrice / 100.0) * totalPrice : 0.0);
				setPromotion(pL);
			})
			.catch((err) => {
				console.error("Error:", err);
			});
	};

	return (
		<div className="modal fullRight fade modal-shopping-cart" id="shoppingCart">
			<div className="modal-dialog">
				<div className="modal-content">
					<div className="header">
						<div className="title fw-5">
							<LangText text="Shopping cart" />
						</div>
						<span className="icon-close icon-close-popup" data-bs-dismiss="modal" />
					</div>
					<div className="wrap">
						{freeDeliveryCharge?.from > 0 ? (
							<div className="tf-mini-cart-threshold">
								<div className="tf-progress-bar">
									<span
										style={{
											width:
												(totalPrice / parseFloat(freeDeliveryCharge.from)) * 100 >= 100
													? "100%"
													: `${(totalPrice / parseFloat(freeDeliveryCharge.from)) * 100}%`,
										}}
									>
										<div className="progress-car">
											<svg xmlns="http://www.w3.org/2000/svg" width={21} height={14} viewBox="0 0 21 14" fill="currentColor">
												<path
													fillRule="evenodd"
													clipRule="evenodd"
													d="M0 0.875C0 0.391751 0.391751 0 0.875 0H13.5625C14.0457 0 14.4375 0.391751 14.4375 0.875V3.0625H17.3125C17.5867 3.0625 17.845 3.19101 18.0104 3.40969L20.8229 7.12844C20.9378 7.2804 21 7.46572 21 7.65625V11.375C21 11.8582 20.6082 12.25 20.125 12.25H17.7881C17.4278 13.2695 16.4554 14 15.3125 14C14.1696 14 13.1972 13.2695 12.8369 12.25H7.72563C7.36527 13.2695 6.39293 14 5.25 14C4.10706 14 3.13473 13.2695 2.77437 12.25H0.875C0.391751 12.25 0 11.8582 0 11.375V0.875ZM2.77437 10.5C3.13473 9.48047 4.10706 8.75 5.25 8.75C6.39293 8.75 7.36527 9.48046 7.72563 10.5H12.6875V1.75H1.75V10.5H2.77437ZM14.4375 8.89937V4.8125H16.8772L19.25 7.94987V10.5H17.7881C17.4278 9.48046 16.4554 8.75 15.3125 8.75C15.0057 8.75 14.7112 8.80264 14.4375 8.89937ZM5.25 10.5C4.76676 10.5 4.375 10.8918 4.375 11.375C4.375 11.8582 4.76676 12.25 5.25 12.25C5.73323 12.25 6.125 11.8582 6.125 11.375C6.125 10.8918 5.73323 10.5 5.25 10.5ZM15.3125 10.5C14.8293 10.5 14.4375 10.8918 14.4375 11.375C14.4375 11.8582 14.8293 12.25 15.3125 12.25C15.7957 12.25 16.1875 11.8582 16.1875 11.375C16.1875 10.8918 15.7957 10.5 15.3125 10.5Z"
												/>
											</svg>
										</div>
									</span>
								</div>
								{freeDeliveryCharge.from - totalPrice > 0 ? (
									selectedCurrency?.value == "kh" ? (
										<div
											className="tf-progress-msg"
											dangerouslySetInnerHTML={{
												__html: deliveryNote?.replace(
													"<price>",
													`<strong>
														${formatCurrency(parseFloat(freeDeliveryCharge.from - totalPrice > 0 ? freeDeliveryCharge.from - totalPrice : 0) * selectedCurrency.exchangeRate)}
														៛
													</strong>`
												),
											}}
										></div>
									) : (
										<div
											className="tf-progress-msg"
											dangerouslySetInnerHTML={{
												__html: deliveryNote?.replace(
													"<price>",
													`<strong>
														$${parseFloat(freeDeliveryCharge.from - totalPrice > 0 ? freeDeliveryCharge.from - totalPrice : 0).toFixed(2)}
													</strong>`
												),
											}}
										></div>
									)
								) : null}
								{freeDeliveryCharge.from - totalPrice <= 0 ? (
									selectedCurrency?.value == "kh" ? (
										<div
											className="tf-progress-msg"
											dangerouslySetInnerHTML={{
												__html: deliveryNoteZero?.replace(
													"<price>",
													`<strong>
														${formatCurrency(parseFloat(freeDeliveryCharge.from - totalPrice > 0 ? freeDeliveryCharge.from - totalPrice : 0) * selectedCurrency.exchangeRate)}
														៛
													</strong>`
												),
											}}
										></div>
									) : (
										<div
											className="tf-progress-msg"
											dangerouslySetInnerHTML={{
												__html: deliveryNoteZero?.replace(
													"<price>",
													`<strong>
														$${parseFloat(freeDeliveryCharge.from - totalPrice > 0 ? freeDeliveryCharge.from - totalPrice : 0).toFixed(2)}
													</strong>`
												),
											}}
										></div>
									)
								) : null}
							</div>
						) : null}

						<div className="tf-mini-cart-wrap">
							<div className="tf-mini-cart-main">
								<div className="tf-mini-cart-sroll">
									<div className="tf-mini-cart-items">
										{cartProducts.map((elm, i) => (
											<div key={i} className="tf-mini-cart-item">
												<div className="tf-mini-cart-image">
													<a onClick={() => linkTo(`/shop/${elm.id}`)} href="#" data-bs-dismiss="modal">
														<img
															alt="image"
															src={`${api.RESOURCE}${elm.color ? elm.color.images[0] : elm.imgSrc}`}
															width={668}
															height={932}
															style={{ objectFit: "cover" }}
														/>
													</a>
												</div>
												<div className="tf-mini-cart-info">
													<div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
														<div style={{ width: "80%" }}>
															<a className="title link" onClick={() => linkTo(`/shop/${elm.id}`)} href="#" data-bs-dismiss="modal">
																{elm.title}
															</a>
															{elm.color ? (
																<div className="meta-variant" style={{ "--meta-variant-color": elm.color.value }}>
																	{elm.color.label} {elm.color?.sku ? ` (${elm.color?.sku})` : ""}
																</div>
															) : null}
														</div>
														<div style={{ padding: "0px", margin: "0px", lineHeight: "16px" }}>
															{selectedCurrency?.value == "kh" ? (
																elm?.discount ? (
																	<div style={{ display: "flex", marginTop: "8px" }}>
																		<span className="new-price fw-6">
																			{formatCurrency((elm.price - elm.discount) * selectedCurrency.exchangeRate)}៛
																		</span>
																		<span className="old-price fw-6" style={{ marginLeft: "8px" }}>
																			{formatCurrency(elm.price * selectedCurrency.exchangeRate)}៛
																		</span>
																	</div>
																) : (
																	<span className="price fw-6">{formatCurrency(elm.price * selectedCurrency.exchangeRate)}៛</span>
																)
															) : elm?.discount ? (
																<div style={{ display: "flex", marginTop: "8px" }}>
																	<span className="new-price fw-6">${(elm.price - elm.discount).toFixed(2)}</span>
																	<span className="old-price fw-6" style={{ marginLeft: "8px" }}>
																		${elm.price.toFixed(2)}
																	</span>
																</div>
															) : (
																<span className="price fw-6">${elm.price.toFixed(2)}</span>
															)}
														</div>
													</div>
													{elm?.productSet?.length > 0
														? elm?.productSet.map((ps, index) => (
																<div key={index} className="popup-cart-product-set">
																	<img
																		src={`${api.RESOURCE}${ps.images.length > 0 ? ps.images[0] : elm.imgSrc}`}
																		width={35}
																		height={35}
																		style={{ objectFit: "cover" }}
																	/>
																	<div className="product-set-title">
																		<p className="product-set-label">{ps.label}</p>
																		<p>{ps.sku}</p>
																	</div>
																	<div className="product-set-qty">x {ps.selectQty}</div>
																</div>
														  ))
														: null}
													<div className="tf-mini-cart-btns">
														{elm?.productSet?.length > 0 ? (
															<span>{elm.quantity} Set(s)</span>
														) : (
															<div className="wg-quantity small">
																<span
																	className="btn-quantity minus-btn"
																	onClick={() => (elm.quantity > 0 ? setQuantity(elm.id, elm.quantity - 1, elm.color) : null)}
																>
																	-
																</span>
																<input
																	type="text"
																	name="number"
																	value={elm.quantity}
																	min={1}
																	onChange={(e) => setQuantity(elm.id, e.target.value / 1, elm.color)}
																/>
																<span
																	className="btn-quantity plus-btn"
																	onClick={() => (elm.productQty > elm.quantity ? setQuantity(elm.id, elm.quantity + 1, elm.color) : null)}
																>
																	+
																</span>
															</div>
														)}
														<div
															className="tf-mini-cart-remove"
															style={{ cursor: "pointer" }}
															onClick={() => (elm?.productSet?.length > 0 ? removeItemSet(elm.id, elm.productSet) : removeItem(elm.id, elm.color))}
														>
															<LangText text="Remove" />
														</div>
													</div>
												</div>
											</div>
										))}

										{!cartProducts.length && (
											<div className="container">
												<div className="row align-items-center mt-5 mb-5">
													<div className="col-12 fs-18">
														<LangText text="Your shop cart is empty" />
													</div>
													<div className="col-12 mt-3">
														<a
															onClick={() => linkTo(`/shop`)}
															href="#"
															data-bs-dismiss="modal"
															className="tf-btn btn-fill animate-hover-btn  w-100 justify-content-center"
															style={{ width: "fit-content" }}
														>
															<LangText text="Explore Products!" />
														</a>
													</div>
												</div>
											</div>
										)}
									</div>
								</div>
							</div>
							<div className="tf-mini-cart-bottom">
								<div className="tf-mini-cart-bottom-wrap p-0">
									<div className="tf-mini-cart-line m-0" />
								</div>
							</div>
							<div className="tf-mini-cart-bottom">
								<div className="tf-mini-cart-bottom-wrap" style={{ paddingTop: "12px" }}>
									{user ? (
										<p className="mb-2">
											<LangText text={textViewCart} />
										</p>
									) : (
										<p className="mb-2">
											<a href="#login" data-bs-toggle="modal" className="fw-6">
												Log in/sign up
											</a>{" "}
											<LangText text={textLoginViewCart} />
										</p>
									)}

									{promotion ? (
										<div className="tf-cart-totals-discounts">
											<div className="tf-cart-total">
												<LangText text="Promotion" />
											</div>
											<div className="tf-totals-total-value">{promotion.discountPrice}%</div>
										</div>
									) : null}

									<div className="tf-cart-totals-discounts total">
										<div className="tf-cart-total">
											<LangText text="Subtotal" />
										</div>
										{selectedCurrency?.value == "kh" ? (
											<div className="tf-totals-total-value fw-6">
												KHR {formatCurrency((totalPrice - promotionPrice) * selectedCurrency.exchangeRate)}៛
											</div>
										) : (
											<div className="tf-totals-total-value fw-6">${(totalPrice - promotionPrice).toFixed(2)} USD</div>
										)}
									</div>

									<div className="tf-mini-cart-view-checkout">
										{user ? (
											<a
												onClick={() => linkTo(`/checkout`)}
												href="#"
												data-bs-dismiss="modal"
												className="tf-btn btn-fill animate-hover-btn  w-100 justify-content-center"
											>
												<span>
													<LangText text="Check out" />
												</span>
											</a>
										) : (
											<a
												href="#login"
												data-bs-toggle="modal"
												className="tf-btn btn-fill animate-hover-btn  w-100 justify-content-center"
												onClick={() => dispatch(setAfterLoginRegister("/checkout"))}
											>
												<span>
													<LangText text="Check out" />
												</span>
											</a>
										)}
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
