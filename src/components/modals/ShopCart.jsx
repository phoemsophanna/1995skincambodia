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
	const [minusTotal, setMinusTotal] = useState(0.0);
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
		const productQty = cartProducts?.reduce((ac, c) => ac + (c?.isPromotionGift ? c.quantity : 0), 0);
		const notIncludeFreeDelivery = cartProducts?.reduce((accumulator, product) => {
			let price = product.price;
			if (product.discount > 0) {
				price = product.price - product.discount;
			}
			return accumulator + (!product?.isFreeDelivery ? product.quantity * price : 0.0);
		}, 0);
		setMinusTotal(notIncludeFreeDelivery);
		checkPromotion(productQty);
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
				setPromotionPrice(0.0);
				setPromotion(null);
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
												((totalPrice - minusTotal) / parseFloat(freeDeliveryCharge.from)) * 100 >= 100
													? "calc(100% + 21px)"
													: `calc(${((totalPrice - minusTotal) / parseFloat(freeDeliveryCharge.from)) * 100}% + 21px)`,
										}}
									>
										<div className="progress-car">
											<svg width={22} height={22} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
												<g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
												<g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
												<g id="SVGRepo_iconCarrier">
													{" "}
													<path
														d="M7.2502 8.99999C7.2502 8.58578 7.58599 8.24999 8.0002 8.24999H11.0002C11.4144 8.24999 11.7502 8.58578 11.7502 8.99999C11.7502 9.4142 11.4144 9.74999 11.0002 9.74999H8.0002C7.58599 9.74999 7.2502 9.4142 7.2502 8.99999Z"
														fill="#000"
													></path>{" "}
													<path
														fillRule="evenodd"
														clipRule="evenodd"
														d="M1.28869 2.76282C1.41968 2.36986 1.84442 2.15749 2.23737 2.28848L2.54176 2.38994C3.16813 2.5987 3.69746 2.77513 4.1137 2.96876C4.55613 3.17459 4.94002 3.42968 5.23112 3.83355C5.52222 4.23743 5.64282 4.68229 5.69817 5.16711C5.70129 5.19437 5.70421 5.222 5.70696 5.24999L16.511 5.24999C17.4869 5.24995 18.3034 5.24992 18.9278 5.34236C19.5793 5.4388 20.2076 5.66048 20.6038 6.26138C21 6.86229 20.9563 7.5271 20.7883 8.16384C20.6273 8.77419 20.3057 9.52462 19.9212 10.4216L19.4544 11.5109C19.2778 11.923 19.1224 12.2855 18.961 12.5725C18.7862 12.8832 18.5728 13.1653 18.2497 13.3784C17.9266 13.5914 17.5832 13.6764 17.2288 13.7147C16.9014 13.75 16.507 13.75 16.0587 13.75H6.15378C6.22758 13.8839 6.31252 13.9943 6.40921 14.091C6.68598 14.3677 7.07455 14.5482 7.80832 14.6468C8.56367 14.7484 9.56479 14.75 11.0002 14.75H19.0002C19.4144 14.75 19.7502 15.0858 19.7502 15.5C19.7502 15.9142 19.4144 16.25 19.0002 16.25H10.9453C9.57776 16.25 8.47541 16.25 7.60845 16.1335C6.70834 16.0125 5.95047 15.7536 5.34855 15.1516C4.74664 14.5497 4.48774 13.7918 4.36673 12.8917C4.25017 12.0248 4.25018 10.9225 4.2502 9.55487L4.2502 6.88303C4.2502 6.17003 4.24907 5.69826 4.20785 5.33726C4.16883 4.99541 4.10068 4.83052 4.01426 4.71062C3.92784 4.59072 3.79296 4.47392 3.481 4.3288C3.15155 4.17554 2.70435 4.02527 2.02794 3.79981L1.76303 3.7115C1.37008 3.58052 1.15771 3.15578 1.28869 2.76282ZM5.80693 12.25H16.022C16.5179 12.25 16.8305 12.249 17.0678 12.2234C17.287 12.1997 17.3713 12.1608 17.424 12.1261C17.4766 12.0914 17.5455 12.0292 17.6537 11.8371C17.7707 11.629 17.8948 11.3421 18.0901 10.8863L18.5187 9.88631C18.9332 8.91911 19.2087 8.2713 19.3379 7.78124C19.4636 7.30501 19.3999 7.16048 19.3515 7.08712C19.3032 7.01376 19.1954 6.89831 18.7082 6.82619C18.2068 6.75196 17.5029 6.74999 16.4506 6.74999H5.7502C5.75021 6.78023 5.75021 6.81069 5.7502 6.84138L5.7502 9.49999C5.7502 10.672 5.75127 11.5544 5.80693 12.25Z"
														fill="#000"
													></path>{" "}
													<path
														fillRule="evenodd"
														clipRule="evenodd"
														d="M7.5002 21.75C6.25756 21.75 5.2502 20.7426 5.2502 19.5C5.2502 18.2573 6.25756 17.25 7.5002 17.25C8.74284 17.25 9.7502 18.2573 9.7502 19.5C9.7502 20.7426 8.74284 21.75 7.5002 21.75ZM6.7502 19.5C6.7502 19.9142 7.08599 20.25 7.5002 20.25C7.91442 20.25 8.2502 19.9142 8.2502 19.5C8.2502 19.0858 7.91442 18.75 7.5002 18.75C7.08599 18.75 6.7502 19.0858 6.7502 19.5Z"
														fill="#000"
													></path>{" "}
													<path
														fillRule="evenodd"
														clipRule="evenodd"
														d="M14.2502 19.5001C14.2502 20.7427 15.2576 21.7501 16.5002 21.7501C17.7428 21.7501 18.7502 20.7427 18.7502 19.5001C18.7502 18.2574 17.7428 17.2501 16.5002 17.2501C15.2576 17.2501 14.2502 18.2574 14.2502 19.5001ZM16.5002 20.2501C16.086 20.2501 15.7502 19.9143 15.7502 19.5001C15.7502 19.0859 16.086 18.7501 16.5002 18.7501C16.9144 18.7501 17.2502 19.0859 17.2502 19.5001C17.2502 19.9143 16.9144 20.2501 16.5002 20.2501Z"
														fill="#000"
													></path>{" "}
												</g>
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
															onClick={() => linkTo(`/shop?filter_by=shop-all`)}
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

										{promotion && promotion.gift ? (
											<div className="container">
												<div className="row align-items-center mt-5 mb-5">
													<div className="col-12 fs-16">
														<strong>Promotion Gift</strong>: {promotion.planName}
													</div>
													<div className="col-12 mt-3">
														<img src={`${api.RESOURCE}${promotion.gift}`} alt="promotion" style={{ width: "100%", borderRadius: "16px" }} />
													</div>
												</div>
											</div>
										) : null}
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
											<div className="tf-totals-total-value">{promotion.planName}</div>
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
