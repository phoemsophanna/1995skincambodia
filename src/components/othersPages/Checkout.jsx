"use client";
import { useContextElement } from "@/context/Context";
import dynamic from "next/dynamic";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });
import { api } from "@/utlis/config";
import axios from "axios";
import { Field, FormikProvider, useFormik } from "formik";
import Cookies from "js-cookie";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import { openQrCodeModal } from "@/utlis/openQrCodeModal";
import { closeModal } from "@/utlis/closeModal";
import { formatCurrency } from "@/utlis/numberFormat";
import { openLogin } from "@/utlis/openLogin";
import { decryptAES } from "@/util/decrypt";
import Script from "next/script";
import { addRecentOrder } from "@/features/masterSlice";
import { openCartModal } from "@/utlis/openCartModal";

export default function Checkout() {
	const { cartProducts, setCartProducts, totalPrice, user, selectedCurrency } = useContextElement();
	const { t } = useTranslation();
	const { lang } = useSelector((state) => state.master);
	const { provinces, freeDeliveryCharge, paymentMethods, paymentNote } = useSelector((state) => state.master);
	const [isFreeDelivery, setIsFreeDelivery] = useState('');
	const [deliveryFee, setDeliveryFee] = useState(0.0);
	const [isLoading, setLoading] = useState(false);
	const router = useRouter();
	const [promotionPrice, setPromotionPrice] = useState(0.0);
	const [promotion, setPromotion] = useState(null);
	const [isApplying, setApplying] = useState(false);
	const [errMessage, setErrMessage] = useState(null);
	const [coupon, setCoupon] = useState(null);
	const [payment, setPayment] = useState(null);
	const [updateProduct, setUpdateProduct] = useState(0);
	const [payWayObj, setPayWayObj] = useState(null);
	const [minusPromotionPrice, setMinusPromotionPrice] = useState(0.0);
	const [inactiveProduct, setInactiveProduct] = useState([]);
	const dispatch = useDispatch();

	useEffect(() => {
		const notIncludeFreeDelivery = cartProducts?.reduce((accumulator, product) => {
			let price = product.price;
			if (product.discount > 0) {
				price = product.price - product.discount;
			}
			return accumulator + (!product?.isFreeDelivery ? product.quantity * price : 0.0);
		}, 0);
		setIsFreeDelivery(freeDeliveryCharge.from < (totalPrice - notIncludeFreeDelivery) ? "FREE" : "PAID");
	}, [freeDeliveryCharge, totalPrice]);

	useEffect(() => {
		if (user) {
			let p = provinces.find((item) => item.province === user.location);
			setDeliveryFee(p ? p.deliveryFee : 0.0);
		}
	}, [user, provinces]);

	useEffect(() => {
		if(updateProduct <= 2){
			resetCartProduct();
			setUpdateProduct(updateProduct + 1);
		}
	},[cartProducts]);

	const resetCartProduct = async () => {
		cartProducts.map(async (pre) => {
			await axios
				.request({
					method: "get",
					maxBodyLength: Infinity,
					url: `${api.BASE_URL}/product-detail-cart/${pre.id}`,
					headers: {
						"Content-Type": "application/json",
						"Accept-Language": lang,
					},
				})
				.then((res) => {
					const product = res.data.data;
					
					const item = {
						...product,
						productQty: pre ? pre.productQty : product.quantity,
						quantity: pre.quantity ? pre.quantity : 1,
						productSet: []
					};

					const itemReset = cartProducts.find((q) => q.id == item.id);
					let items = [...cartProducts];
					const itemIndex = items.indexOf(itemReset);
					items[itemIndex] = item;
					setCartProducts(items);
				})
				.catch((err) => {
					console.error("Error:", err);
				});
		});
	}

	const checkoutForm = useFormik({
		enableReinitialize: true,
		initialValues: {
			paymentOption: "",
			acceptTermCondition: [],
			location: user ? user.location : "",
			address: user ? user.address : "",
			fullName: user ? user.name : "",
			firstName: user ? user.firstName : "",
			lastName: user ? user.lastName : "",
			receiverPhone: user ? user.phone : "",
			receiverEmail: user ? user.email : "",
			transactionNote: "",
			subTotalPrice: 0.0,
			youSave: 0.0,
			coupon: "",
			grandTotalPrice: 0.0,
			shippingType: "FREE",
			shippingPrice: 0.0,
			products: [],
			promotionPlanId: 0,
		},
		validationSchema: Yup.object().shape({
			acceptTermCondition: Yup.array().required(t("You are not accept our term & condition!")).min(1, t("You are not accept our term & condition!")),
			location: Yup.string().required(t("Please select your province!")),
			address: Yup.string().required(t("Please enter your address!")),
			fullName: Yup.string().required(t("Please enter your full name!")),
			receiverPhone: Yup.string().required(t("Please enter your phone number!")),
			paymentOption: Yup.string().required(t("Please select your payment method!")),
		}),
		onSubmit: async (values) => {
			values.products = cartProducts?.map((value) => ({ ...value, color: value?.color ? value?.color : null }));
			values.subTotalPrice = totalPrice;
			values.shippingType = isFreeDelivery;
			values.grandTotalPrice = totalPrice;
			if (promotion) {
				values.promotionPlanId = promotion.id;
				if (promotion.discountPrice > 0) {
					const notIncludePromotion = cartProducts?.reduce((accumulator, product) => {
						let price = product.price;
						if (product.discount > 0) {
							price = product.price - product.discount;
						}
						return accumulator + (!product?.isPromotionGift ? product.quantity * price : 0.0);
					}, 0);
					const discountPrice = promotion ? (totalPrice - notIncludePromotion) * (promotion.discountPrice / 100.0) : 0.0;
					values.youSave += discountPrice;
				}
			}

			if (coupon) {
				const couponPrice = coupon.type === "USD" ? coupon.couponPrice : (coupon.couponPrice / 100.0) * totalPrice;
				values.youSave += couponPrice;
				values.coupon = coupon.couponCode;
			} else {
				values.coupon = "";
			}
			values.grandTotalPrice = values.grandTotalPrice - values.youSave;

			if (values.shippingType !== "FREE") {
				values.grandTotalPrice = values.grandTotalPrice + deliveryFee;
				values.shippingPrice = deliveryFee;
			}

			const TOKEN = Cookies.get("USER_TOKEN");

			if (inactiveProduct.length > 0) {
				toast.error("Please remove close product before checkout.");
				openCartModal();
			} else {
				if (TOKEN && TOKEN != "") {
					checkout();
				} else {
					openLogin();
				}
			}
		},
	});

	console.log();

	const paymentForm = useFormik({
		enableReinitialize: true,
		initialValues: {
			paymentFile: null,
		},
		validationSchema: Yup.object().shape({
			paymentFile: Yup.mixed().required(t("Please upload your payment!")),
		}),
		onSubmit: (values) => {
			checkout();
		},
	});

	const checkout = async () => {
		const formData = new FormData();

		// formData.append("currency", selectedCurrency?.value);
		formData.append("currency", "us");
		formData.append("paymentOption", checkoutForm.values.paymentOption);
		formData.append("acceptTermCondition", checkoutForm.values.acceptTermCondition);
		formData.append("location", checkoutForm.values.location);
		formData.append("address", checkoutForm.values.address);
		formData.append("firstName", checkoutForm.values.firstName);
		formData.append("lastName", checkoutForm.values.lastName);
		formData.append("receiverPhone", checkoutForm.values.receiverPhone);
		formData.append("receiverEmail", checkoutForm.values.receiverEmail);
		formData.append("transactionNote", checkoutForm.values.transactionNote);
		formData.append("subTotalPrice", checkoutForm.values.subTotalPrice);
		formData.append("youSave", checkoutForm.values.youSave);
		formData.append("coupon", checkoutForm.values.coupon);
		formData.append("grandTotalPrice", checkoutForm.values.grandTotalPrice);
		formData.append("shippingType", checkoutForm.values.shippingType);
		formData.append("shippingPrice", checkoutForm.values.shippingPrice);
		formData.append("products", JSON.stringify(checkoutForm.values.products));
		formData.append("promotionPlanId", checkoutForm.values.promotionPlanId);

		const TOKEN = Cookies.get("USER_TOKEN");
		setLoading(true);
		await axios
			.post(`${api.BASE_URL}/order/place-order`, formData, {
				headers: {
					"Content-Type": "multipart/form-data",
					Authorization: `Bearer ${TOKEN}`,
				},
			})
			.then((res) => {
				if (res.data.status == "success") {
					if (checkoutForm.values.paymentOption === "cash") {
						closeModal("qrCodeModal");
						toast.success(t("Your order is successfully."));
						setCartProducts([]);
						router.push("/");
					} else {
						const result = decryptAES(res.data.result);
						setPayWayObj(result);
						setTimeout(() => {
							AbaPayway.checkout();
							setLoading(false);
							dispatch(addRecentOrder(result?.orderNumber));
						}, 1500);
					}
				} else {
					toast.error("Something went wrong!");
					setLoading(false);
				}
			})
			.catch((err) => {
				console.error("Error:", err);
				toast.error("Something went wrong!");
				setLoading(false);
			});
	};

	const applyCouponForm = async (value) => {
		setApplying(true);
		const TOKEN = Cookies.get("USER_TOKEN");

		if (TOKEN && TOKEN != "") {
			await axios
				.request({
					method: "post",
					maxBodyLength: Infinity,
					url: `${api.BASE_URL}/order/apply-coupon`,
					headers: {
						"Content-Type": "application/json",
						Authorization: `Bearer ${TOKEN}`,
					},
					data: { promoCode: value },
				})
				.then((res) => {
					if (res.data.status === 200) {
						toast.success(t("Apply coupon successfully!"));
						setCoupon(res.data.data);
						setErrMessage(null);
					} else {
						toast.error(res.data.message);
						setErrMessage(res.data.message);
					}
				})
				.catch((err) => {
					console.error("Error:", err);
					toast.error("Something went wrong!");
					setErrMessage("Coupon is invalid!");
				})
				.finally(() => setApplying(false));
		} else {
			openLogin();
		}
	};

	useEffect(() => {
		const productQty = cartProducts?.reduce((ac, c) => ac + (c?.isPromotionGift ? c.quantity : 0), 0);
		checkPromotion(productQty);
	}, [cartProducts, totalPrice]);

	useEffect(() => {
		checkActiveProduct();
	}, [cartProducts]);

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
				const notIncludePromotion = cartProducts?.reduce((accumulator, product) => {
					let price = product.price;
					if (product.discount > 0) {
						price = product.price - product.discount;
					}
					return accumulator + (!product?.isPromotionGift ? product.quantity * price : 0.0);
				}, 0);
				setPromotionPrice(pL ? (pL.discountPrice / 100.0) * (totalPrice - notIncludePromotion) : 0.0);
				setPromotion(pL);
			})
			.catch((err) => {
				console.error("Error:", err);
				setPromotionPrice(0.0);
				setPromotion(null);
			});
	};

	const checkActiveProduct = async () => {
		const idArr = cartProducts?.map((product) => product.id);
		const ids = idArr.join(",");
		if (idArr?.length > 0) {
			await axios
				.request({
					method: "get",
					maxBodyLength: Infinity,
					url: `${api.BASE_URL}/check-product-active?ids=${ids}`,
					headers: {
						"Content-Type": "application/json",
					},
				})
				.then((res) => {
					setInactiveProduct(res.data.inactiveIds);
				})
				.catch((err) => {
					console.error("Error:", err);
				});
		}
	};

	return (
		<section className="flat-spacing-11">
			<div className="container">
				<FormikProvider value={checkoutForm}>
					<form
						onSubmit={(e) => {
							e.preventDefault();
							checkoutForm.handleSubmit();
							return false;
						}}
						action="#"
					>
						<div className="tf-page-cart-wrap layout-2">
							<div className="tf-page-cart-item">
								<h5 className="fw-5 mb_20">
									<LangText text="Billing details" />
								</h5>
								<div className="form-checkout">
									<div className="box grid-2">
										<fieldset className="fieldset">
											<label htmlFor="first-name">
												<LangText text="Full Name" />
												<span className="required"></span>
											</label>
											<input
												type="text"
												id="first-name"
												name="fullName"
												onChange={checkoutForm.handleChange}
												onBlur={checkoutForm.handleBlur}
												value={checkoutForm.values.fullName}
											/>
											{checkoutForm.errors.fullName && checkoutForm.touched.fullName ? (
												<span className="error-input">{checkoutForm.errors.fullName}</span>
											) : null}
										</fieldset>
										<fieldset className="fieldset">
											<label htmlFor="phone">
												<LangText text="Phone Number" />
												<span className="required"></span>
											</label>
											<input
												type="text"
												id="phone"
												name="receiverPhone"
												onChange={checkoutForm.handleChange}
												onBlur={checkoutForm.handleBlur}
												value={checkoutForm.values.receiverPhone}
											/>
											{checkoutForm.errors.receiverPhone && checkoutForm.touched.receiverPhone ? (
												<span className="error-input">{checkoutForm.errors.receiverPhone}</span>
											) : null}
										</fieldset>
										<fieldset className="fieldset">
											<label htmlFor="country">
												<LangText text="City/Province" />
												<span className="required"></span>
											</label>
											<div className="select-custom">
												<select
													className="tf-select w-100"
													id="country"
													name="location"
													onChange={(e) => {
														checkoutForm.handleChange(e);
														let p = provinces.find((item) => item.province === e.target.value);
														setDeliveryFee(p ? p.deliveryFee : 0.0);
													}}
													onBlur={checkoutForm.handleBlur}
													value={checkoutForm.values.location}
												>
													<option value="" disabled>
														{" "}
														-- <LangText text="Select City/Province" /> --{" "}
													</option>
													{provinces?.map((item, i) => (
														<option value={`${item.province}`} key={i}>
															{item.name}
														</option>
													))}
												</select>
											</div>
											{checkoutForm.errors.location && checkoutForm.touched.location ? (
												<span className="error-input">{checkoutForm.errors.location}</span>
											) : null}
										</fieldset>
										<fieldset className="box fieldset">
											<label htmlFor="address">
												<LangText text="Address" />
												<span className="required"></span>
											</label>
											<input
												type="text"
												id="address"
												name="address"
												onChange={checkoutForm.handleChange}
												onBlur={checkoutForm.handleBlur}
												value={checkoutForm.values.address}
											/>
											{checkoutForm.errors.address && checkoutForm.touched.address ? (
												<span className="error-input">{checkoutForm.errors.address}</span>
											) : null}
										</fieldset>
									</div>
									
									
									<fieldset className="box fieldset">
										<label htmlFor="note">
											<LangText text="Order notes (optional)" />
										</label>
										<textarea
											id="note"
											name="transactionNote"
											onChange={checkoutForm.handleChange}
											onBlur={checkoutForm.handleBlur}
											value={checkoutForm.values.transactionNote}
										/>
									</fieldset>
								</div>
							</div>
							<div className="tf-page-cart-footer">
								<div className="tf-cart-footer-inner">
									<h5 className="fw-5 mb_20">
										<LangText text="Your order" />
									</h5>
									<div className="tf-page-cart-checkout widget-wrap-checkout">
										<ul className="wrap-checkout-product">
											{cartProducts.map((elm, i) => (
												<li key={i} className="checkout-product-item">
													<figure className="img-product">
														<img alt="product" src={`${api.RESOURCE}${elm.color ? elm.color.images[0] : elm.imgSrc}`} width={720} height={1005} />
														<span className="quantity">{elm.quantity}</span>
													</figure>
													{selectedCurrency?.value == "kh" ? (
														<div className="content">
															<div className="info">
																<p className="name">
																	{elm.title}
																	{inactiveProduct.includes(elm.id) ? (
																		<small className="text-danger" style={{ fontWeight: "bold" }}>
																			{" "}
																			(CLOSED)
																		</small>
																	) : (
																		""
																	)}
																</p>
																{elm.color ? (
																	<div className="variant" style={{ "--meta-variant-color": elm.color.value }}>
																		{elm.color.label}
																		{elm.color?.sku ? ` (${elm.color?.sku})` : ""}
																	</div>
																) : null}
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
															</div>
															{elm?.discount > 0 ? (
																<span className="price">
																	{formatCurrency((elm.price - elm.discount) * elm.quantity * selectedCurrency.exchangeRate)}៛
																</span>
															) : (
																<span className="price">{formatCurrency(elm.price * elm.quantity * selectedCurrency.exchangeRate)}៛</span>
															)}
														</div>
													) : (
														<div className="content">
															<div className="info">
																<p className="name">
																	{elm.title}
																	{inactiveProduct.includes(elm.id) ? (
																		<small className="text-danger" style={{ fontWeight: "bold" }}>
																			{" "}
																			(CLOSED)
																		</small>
																	) : (
																		""
																	)}
																</p>
																{elm.color ? (
																	<div className="variant" style={{ "--meta-variant-color": elm.color.value }}>
																		{elm.color.label}
																		{elm.color?.sku ? ` (${elm.color?.sku})` : ""}
																	</div>
																) : null}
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
															</div>
															{elm?.discount > 0 ? (
																<span className="price">${((elm.price - elm.discount - (elm?.countDown ? Number(elm.countDown.discount) : 0)) * elm.quantity).toFixed(2)}</span>
															) : elm?.countDown ? (
																<span className="price">${((elm.price - (elm?.countDown ? Number(elm.countDown.discount) : 0)) * elm.quantity).toFixed(2)}</span>
															) : (
																<span className="price">${(elm.price * elm.quantity).toFixed(2)}</span>
															)}
														</div>
													)}
												</li>
											))}
										</ul>
										{!cartProducts.length && (
											<div className="container">
												<div className="row align-items-center mt-5 mb-5">
													<div className="col-12 fs-18">Your shop cart is empty</div>
													<div className="col-12 mt-3">
														<Link
															href={`/shop`}
															className="tf-btn btn-fill animate-hover-btn  w-100 justify-content-center"
															style={{ width: "fit-content" }}
														>
															<LangText text="Explore Products!" />
														</Link>
													</div>
												</div>
											</div>
										)}
										{promotion && promotion?.gift ? (
											<div className="promotion-gift" style={{backgroundImage: `url(${api.RESOURCE}${promotion.gift})`}}>
												<img src={`${api.RESOURCE}${promotion.gift}`} alt="" />
												<div className="promotion-gift-content">
													<p>Promotion Gift</p>
													<h3>{promotion.planName}</h3>
												</div>
											</div>
										) : null}
										{cartProducts.length > 0 && (
											<>
												<div className="coupon-box" style={{ alignItems: "flex-start" }}>
													<div className="w-100">
														<input
															type="text"
															placeholder="Discount code"
															name="coupon"
															onChange={checkoutForm.handleChange}
															onBlur={checkoutForm.handleBlur}
															value={checkoutForm.values.coupon}
														/>
														{errMessage && checkoutForm.touched.coupon ? <span className="error-input">{errMessage}</span> : null}
													</div>
													<button
														type="button"
														onClick={() => applyCouponForm(checkoutForm.values.coupon)}
														className="tf-btn btn-sm  btn-fill btn-icon animate-hover-btn"
													>
														<LangText text="Apply" />
													</button>
												</div>

												<div className="d-flex justify-content-between line pb_15">
													<p>
														<LangText text="Subtotal" />
													</p>
													{selectedCurrency?.value == "kh" ? (
														<p className="total">{formatCurrency(totalPrice * selectedCurrency.exchangeRate)}៛</p>
													) : (
														<p className="total">${totalPrice.toFixed(2)}</p>
													)}
												</div>
												{promotion && promotion?.discountPrice > 0 ? (
													<div className="d-flex justify-content-between line pb_20">
														<p>
															<LangText text="Promotion" /> (
															<small style={{ fontSize: "12px", fontWeight: "600", textDecoration: "underline dotted" }}>{promotion.planName}</small>)
														</p>
														<p className="total fw-5">{promotion.discountPrice}%</p>
													</div>
												) : null}
												{coupon ? (
													<div className="d-flex justify-content-between line pb_20">
														<p>
															<LangText text="Coupon" /> (
															<small style={{ fontSize: "12px", fontWeight: "600", textDecoration: "underline dotted" }}>{coupon.couponCode}</small>)
														</p>
														{coupon.type === "USD" ? (
															selectedCurrency?.value == "kh" ? (
																<p className="total">{formatCurrency(coupon.couponPrice * selectedCurrency.exchangeRate)}៛</p>
															) : (
																<p className="total">${coupon.couponPrice.toFixed(2)}</p>
															)
														) : (
															<p className="total">{coupon.couponPrice}%</p>
														)}
													</div>
												) : null}

												<div className="d-flex justify-content-between line pb_15">
													<p>
														<LangText text="Shipping Fee" />
													</p>
													{isFreeDelivery === "FREE" ? (
														<p className="total">FREE</p>
													) : selectedCurrency?.value == "kh" ? (
														<p className="total">{formatCurrency(deliveryFee * selectedCurrency.exchangeRate)}៛</p>
													) : (
														<p className="total">${deliveryFee.toFixed(2)}</p>
													)}
												</div>
												<div className="d-flex justify-content-between line pb_20">
													<h6 className="fw-5">
														<LangText text="Total" />
													</h6>
													{selectedCurrency?.value == "kh" ? (
														coupon ? (
															<h6 className="total fw-5">
																{formatCurrency(
																	(totalPrice -
																		(promotionPrice + (coupon.type === "USD" ? coupon.couponPrice : (coupon.couponPrice / 100.0) * totalPrice)) +
																		(isFreeDelivery === "FREE" ? 0.0 : deliveryFee)) *
																		selectedCurrency.exchangeRate
																)}
																៛
															</h6>
														) : (
															<h6 className="total fw-5">
																{formatCurrency(
																	(totalPrice - promotionPrice + (isFreeDelivery === "FREE" ? 0.0 : deliveryFee)) * selectedCurrency.exchangeRate
																)}
																​ ៛
															</h6>
														)
													) : coupon ? (
														<h6 className="total fw-5">
															$
															{(
																totalPrice -
																(promotionPrice + (coupon.type === "USD" ? coupon.couponPrice : (coupon.couponPrice / 100.0) * totalPrice)) +
																(isFreeDelivery === "FREE" ? 0.0 : deliveryFee)
															).toFixed(2)}
														</h6>
													) : (
														<h6 className="total fw-5">
															${(totalPrice - promotionPrice + (isFreeDelivery === "FREE" ? 0.0 : deliveryFee))?.toFixed(2)}
														</h6>
													)}
												</div>
												<div className="wd-check-payment">
													<p className="text_black-2 mb-2">{paymentNote}</p>
													{checkoutForm.values.location != "Phnom Penh" ? (
														<div className="radio-input-payment-method mb-1">
															<Field type="radio" name="paymentOption" value="abapay_khqr" className="form-check-input" id={`value-1`} />
															<label htmlFor={`value-1`} className="payment-method-item">
																<img src="/images/payments/aba_bank_lg.svg" alt="" />
																<div className="method-content">
																	<h4>ABA KHQR</h4>
																	<p>Scan to pay with any banking app</p>
																</div>
															</label>
														</div>
													) : (
														<div className="radio-input-payment-method mb-1">
															<Field type="radio" name="paymentOption" value="abapay_khqr" className="form-check-input" id={`value-1`} />
															<label htmlFor={`value-1`} className="payment-method-item">
																<img src="/images/payments/aba_bank_lg.svg" alt="" />
																<div className="method-content">
																	<h4>ABA KHQR</h4>
																	{/* <p>Scan to pay with any banking app.</p> */}
																</div>
															</label>
															{paymentMethods?.length > 0 ? (
																<>
																	<Field type="radio" name="paymentOption" value="cash" className="form-check-input" id={`value-2`} />
																	<label htmlFor={`value-2`} className="payment-method-item">
																		<img
																			src={
																				paymentMethods[0].image
																					? `${api.RESOURCE}${paymentMethods[0].image}`
																					: "/images/payments/cash_on_delivery.svg"
																			}
																			alt=""
																		/>
																		<div className="method-content">
																			<h4>{paymentMethods[0].title}</h4>
																			<p>{paymentMethods[0].accountName}</p>
																		</div>
																	</label>
																</>
															) : null}
														</div>
													)}
													{checkoutForm.errors.paymentOption && checkoutForm.touched.paymentOption ? (
														<span className="error-input">{checkoutForm.errors.paymentOption}</span>
													) : null}

													<div className="box-checkbox fieldset-radio mt-3">
														<input
															type="checkbox"
															id="check-agree"
															className="tf-check"
															name="acceptTermCondition"
															value="1"
															onChange={checkoutForm.handleChange}
															onBlur={checkoutForm.handleBlur}
															checked={checkoutForm.values.acceptTermCondition.includes("1") ? true : false}
														/>
														<label htmlFor="check-agree" className="text_black-2">
															<LangText text="accept_term" />{" "}
															<Link href={`/terms-conditions`} className="text-decoration-underline">
																<LangText text="terms and conditions" />
															</Link>
															.<br />
															{checkoutForm.errors.acceptTermCondition && checkoutForm.touched.acceptTermCondition ? (
																<span className="error-input">{checkoutForm.errors.acceptTermCondition}</span>
															) : null}
														</label>
													</div>
												</div>
												{isLoading ? (
													<button className="tf-btn  btn-fill btn-icon animate-hover-btn justify-content-center" type="button">
														<div className="spinner-border spinner-border-sm text-light" role="status">
															<span className="visually-hidden">Loading...</span>
														</div>{" "}
														{t("Ordering...")}
													</button>
												) : (
													<button className="tf-btn  btn-fill btn-icon animate-hover-btn justify-content-center" type="submit">
														Place order
													</button>
												)}
											</>
										)}
									</div>
								</div>
							</div>
						</div>
					</form>
				</FormikProvider>
			</div>
			<div className="modal modalCentered fade form-sign-in modal-part-content" id="qrCodeModal">
				<div className="modal-dialog modal-dialog-centered" style={{ maxWidth: "450px" }}>
					<div className="modal-content" style={{ padding: "18px 16px", overflowY: "auto" }}>
						<div className="header">
							<div className="demo-title  mt-0" style={{ fontSize: "18px", fontWeight: "500" }}>
								<LangText text="PAY WITH KHQR" />
							</div>
							<span className="icon-close icon-close-popup" data-bs-dismiss="modal" />
						</div>
						<div className="tf-login-form">
							<form
								onSubmit={(e) => {
									e.preventDefault();
									paymentForm.handleSubmit();
									return false;
								}}
								action="#"
								acceptCharset="utf-8"
							>
								{payment && <img src={`${api.RESOURCE}${payment?.image}`} alt="" width={250} style={{ margin: "0 auto", display: "block" }} />}
								<div className="text-center my-4">
									{selectedCurrency?.value == "kh" ? (
										<label style={{ fontSize: "18px", marginTop: "14px" }}>
											<LangText text="Total Price" />: {formatCurrency(checkoutForm.values.grandTotalPrice * selectedCurrency.exchangeRate)}៛
										</label>
									) : (
										<label style={{ fontSize: "18px" }}>
											<LangText text="Total Price" />: ${checkoutForm.values.grandTotalPrice.toFixed(2)}
										</label>
									)}
								</div>
								<div className="mb-3">
									<input
										className="form-control"
										type="file"
										id="formFile"
										name="paymentFile"
										onChange={(event) => {
											paymentForm.setFieldValue("paymentFile", event.currentTarget.files[0]);
										}}
									/>
									{paymentForm.errors.paymentFile && paymentForm.touched.paymentFile ? (
										<span className="error-input">{paymentForm.errors.paymentFile}</span>
									) : null}
								</div>
								<div className="bottom">
									<div className="w-100">
										{isLoading ? (
											<button type="button" disabled className="tf-btn btn-fill animate-hover-btn w-100 justify-content-center">
												<div className="spinner-border spinner-border-sm text-light" role="status">
													<span className="visually-hidden">Loading...</span>
												</div>{" "}
												{t("Ordering...")}
											</button>
										) : (
											<button type="submit" className="tf-btn btn-fill animate-hover-btn w-100 justify-content-center">
												<span>Pay</span>
											</button>
										)}
									</div>
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>
			<form method="POST" target="aba_webservice" action={payWayObj?.api} id="aba_merchant_request">
				<input type="hidden" name="hash" value={payWayObj?.hash} id="hash" />
				<input type="hidden" name="tran_id" value={payWayObj?.tran_id} id="tran_id" />
				<input type="hidden" name="amount" value={payWayObj?.amount} id="amount" />
				<input type="hidden" name="currency" value={payWayObj?.currency} id="currency" />
				<input type="hidden" name="firstname" value={payWayObj?.firstName} id="firstname" />
				<input type="hidden" name="lastname" value={payWayObj?.lastName} id="lastname" />
				<input type="hidden" name="phone" value={payWayObj?.phone} id="phone" />
				<input type="hidden" name="req_time" value={payWayObj?.req_time} id="req_time" />
				<input type="hidden" name="merchant_id" value={payWayObj?.merchant_id} id="merchant_id" />
				<input type="hidden" name="payment_option" value={payWayObj?.payment_option} id="payment_option" />
				<input type="hidden" name="return_url" value={payWayObj?.returnUrl} id="return_url" />
				<input type="hidden" name="items" value={payWayObj?.items} id="items" />
				<input type="hidden" name="continue_success_url" value={payWayObj?.continue_success_url} id="continue_success_url" />
				<input type="hidden" name="view_type" value={payWayObj?.view_type} id="view_type" />
			</form>
			<Script src="https://checkout.payway.com.kh/plugins/checkout2-0.js" />
		</section>
	);
}
