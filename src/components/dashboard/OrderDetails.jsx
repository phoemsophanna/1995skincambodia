"use client";
import { api } from "@/utlis/config";
import { formatCurrency } from "@/utlis/numberFormat";
import axios from "axios";
import Cookies from "js-cookie";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function OrderDetails({ orderNumber }) {
	const { contact, deliveryInformation } = useSelector((state) => state.master);
	const [order, setOrder] = useState(null);
	useEffect(() => {
		const tabs = () => {
			document.querySelectorAll(".widget-tabs").forEach((widgetTab) => {
				const titles = widgetTab.querySelectorAll(".widget-menu-tab .item-title");

				titles.forEach((title, index) => {
					title.addEventListener("click", () => {
						// Remove active class from all menu items
						titles.forEach((item) => item.classList.remove("active"));
						// Add active class to the clicked item
						title.classList.add("active");

						// Remove active class from all content items
						const contentItems = widgetTab.querySelectorAll(".widget-content-tab > *");
						contentItems.forEach((content) => content.classList.remove("active"));

						// Add active class and fade-in effect to the matching content item
						const contentActive = contentItems[index];
						contentActive.classList.add("active");
						contentActive.style.display = "block";
						contentActive.style.opacity = 0;
						setTimeout(() => (contentActive.style.opacity = 1), 0);

						// Hide all siblings' content
						contentItems.forEach((content, idx) => {
							if (idx !== index) {
								content.style.display = "none";
							}
						});
					});
				});
			});
		};

		// Call the function to initialize the tabs
		tabs();

		// Clean up event listeners when the component unmounts
		return () => {
			document.querySelectorAll(".widget-menu-tab .item-title").forEach((title) => {
				title.removeEventListener("click", () => {});
			});
		};
	}, []);

	const fetchOrderList = async (id) => {
		const token = Cookies.get("USER_TOKEN");
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/order/detail/${id}`,
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
			})
			.then((res) => {
				setOrder(res.data.data);
			})
			.catch((err) => {
				console.error("Error:", err);
				toast.error("Something went wrong!");
			});
	};

	useEffect(() => {
		if (orderNumber) {
			fetchOrderList(orderNumber);
		}
		return () => setOrder(null);
	}, [orderNumber]);

	return (
		<div className="wd-form-order">
			<div className="order-head">
				<div className="content">
					<div className="badge">{order?.orderStatus}</div>
					<h6 className="mt-8 fw-5">Order #{order?.orderNumber}</h6>
				</div>
			</div>
			<div className="tf-grid-layout md-col-2 gap-15">
				<div className="item">
					<div className="text-2 text_black-2">Order Date</div>
					<div className="text-2 mt_4 fw-6">{order?.orderAt}</div>
				</div>
				<div className="item">
					<div className="text-2 text_black-2">Payment Methods</div>
					<div className="text-2 mt_4 fw-6">{order?.paymentOption === "cash" ? "CASH ON DELIVERY" : "ABA KHQR"}</div>
				</div>
				<div className="item">
					<div className="text-2 text_black-2">Total Price</div>
					{order?.currency == "kh" ? (
						<div className="text-2 mt_4 fw-6">{formatCurrency(order?.totalPrice)}៛</div>
					) : (
						<div className="text-2 mt_4 fw-6">${order?.totalPrice?.toFixed(2)}</div>
					)}
				</div>
				<div className="item">
					<div className="text-2 text_black-2">Delivery</div>
					{order?.shippingPrice > 0 ? (
						order?.currency == "kh" ? (
							<div className="text-2 mt_4 fw-6">{formatCurrency(order?.shippingPrice)}៛</div>
						) : (
							<div className="text-2 mt_4 fw-6">${order?.shippingPrice?.toFixed(2)}</div>
						)
					) : (
						"FREE"
					)}
				</div>
				<div className="item">
					{order?.promotion && order?.promotion?.gift ? (
						<div className="promotion-gift" style={{backgroundImage: `url(${api.RESOURCE}${order?.promotion?.gift})`}}>
							<img src={`${api.RESOURCE}${order?.promotion?.gift}`} alt="" />
							<div className="promotion-gift-content">
								<p>Promotion Gift</p>
								<h3>{order?.promotion?.planName}</h3>
							</div>
						</div>
					) : null}
				</div>
			</div>
			<div className="widget-tabs style-has-border widget-order-tab">
				<ul className="widget-menu-tab">
					<li className="item-title active">
						<span className="inner">Order History</span>
					</li>
					<li className="item-title">
						<span className="inner">Item Details ({order?.products?.length || "0"})</span>
					</li>
					<li className="item-title">
						<span className="inner">Courier</span>
					</li>
					<li className="item-title">
						<span className="inner">Receiver</span>
					</li>
				</ul>
				<div className="widget-content-tab">
					<div className="widget-content-inner active">
						<div className="widget-timeline">
							<ul className="timeline">
								{order?.orderApproved ? (
									<li>
										<div className={"timeline-badge" + (order?.orderApproved ? " success" : "")} />
										<div className="timeline-box">
											<a className="timeline-panel" href="#">
												<div className="text-2 fw-6">Order Approved</div>
												{order?.orderApproved ? (
													<span>
														{order?.orderApproved?.date} {order?.orderApproved?.time}
													</span>
												) : null}
											</a>
											{order?.orderApproved ? <p>{order?.orderApproved?.message}</p> : null}
										</div>
									</li>
								) : (
									<li>
										<div className={"timeline-badge" + (order?.orderPending ? " success" : "")} />
										<div className="timeline-box">
											<a className="timeline-panel" href="#">
												<div className="text-2 fw-6">Order Placed</div>
												{order?.orderPending ? (
													<span>
														{order?.orderPending?.date} {order?.orderPending?.time}
													</span>
												) : null}
											</a>
											{order?.orderPending ? <p>{order?.orderPending?.message}</p> : null}
										</div>
									</li>
								)}

								<li>
									<div className={"timeline-badge" + (order?.orderPickup ? " success" : "")} />
									<div className="timeline-box">
										<a className="timeline-panel" href="#">
											<div className="text-2 fw-6">Product Packaging</div>
											{order?.orderPickup ? (
												<span>
													{order?.orderPickup?.date} {order?.orderPickup?.time}
												</span>
											) : null}
										</a>
										{order?.orderPickup ? <p>{order?.orderPickup?.message}</p> : null}
									</div>
								</li>
								<li>
									<div className={"timeline-badge" + (order?.orderShipping ? " success" : "")} />
									<div className="timeline-box">
										<a className="timeline-panel" href="#">
											<div className="text-2 fw-6">Product Shipped</div>
											{order?.orderShipping ? (
												<span>
													{order?.orderShipping?.date} {order?.orderShipping?.time}
												</span>
											) : null}
										</a>
										{order?.orderShipping ? <p>{order?.orderShipping?.message}</p> : null}
									</div>
								</li>
								<li>
									<div className={"timeline-badge" + (order?.orderComplete ? " success" : "")} />
									<div className="timeline-box">
										<a className="timeline-panel" href="#">
											<div className="text-2 fw-6">Completed</div>
											{order?.orderComplete ? (
												<span>
													{order?.orderComplete?.date} {order?.orderComplete?.time}
												</span>
											) : null}
										</a>
										{order?.orderComplete ? <p>{order?.orderComplete?.message}</p> : null}
									</div>
								</li>
							</ul>
						</div>
					</div>
					<div className="widget-content-inner">
						{order?.products?.map((value, index) => (
							<div className="order-head" key={index} style={value.productSet && JSON.parse(value.productSet)?.length > 0 ? {alignItems: 'flex-start'} : null}>
								<figure className="img-product">
									<img alt="product" src={value.productImage} width="720" height="1005" />
								</figure>
								<div className="content">
									<div className="text-2 fw-6">
										{value.productName}
										{value.productNameKm ? ` / ${value.productNameKm}` : ""}
									</div>
									<div className="mt_4">
										<span className="fw-6">Price :</span> ${value.productPrice.toFixed(2)}
									</div>
									<div className="mt_4">
										<span className="fw-6">Quantity :</span> {value.quantity}
									</div>
									{value.color ? (
										<div className="mt_4">
											<span className="fw-6">Color :</span> {value.color} - {value.sku}
										</div>
									) : null}
									{JSON.parse(value.productSet).map((ps, index) => (
										<div key={index} className="popup-cart-product-set">
											<img
												src={`${api.RESOURCE}${ps.images.length > 0 ? ps.images[0] : value.productImage}`}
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
									))}
								</div>
							</div>
						))}

						<ul>
							{order?.yourSaving > 0 ? (
								<>
									<li className="d-flex justify-content-between text-2">
										<span>Subtotal Price</span>
										{order?.currency == "kh" ? (
											<span className="fw-6">{formatCurrency(order?.subTotalPrice)}៛</span>
										) : (
											<span className="fw-6">${order?.subTotalPrice?.toFixed(2)}</span>
										)}
									</li>
									<li className="d-flex justify-content-between text-2 mt_4 pb_8 ">
										<span>Total Discounts</span>
										{order?.currency == "kh" ? (
											<span className="fw-6">{formatCurrency(order?.yourSaving)}៛</span>
										) : (
											<span className="fw-6">${order?.yourSaving?.toFixed(2)}</span>
										)}
									</li>
								</>
							) : null}

							<li className="d-flex justify-content-between text-2 mt_8">
								<span>Total Price</span>
								{order?.currency == "kh" ? (
									<span className="fw-6">{formatCurrency(order?.totalPrice - order?.shippingPrice)}៛</span>
								) : (
									<span className="fw-6">${(order?.totalPrice - order?.shippingPrice)?.toFixed(2)}</span>
								)}
							</li>
						</ul>
					</div>
					<div className="widget-content-inner" dangerouslySetInnerHTML={{ __html: deliveryInformation || "" }}></div>
					<div className="widget-content-inner">
						<p className="text-2 text_success">Thank you Your order has been received</p>
						<ul className="mt_20">
							<li>
								Receiver Name : <span className="fw-7">1995Skin Cambodia Store</span>
							</li>
							<li>
								Phone Number : <span className="fw-7">{contact?.phoneNumber}</span>
							</li>
							<li>
								Email Address : <span className="fw-7">{contact?.email}</span>
							</li>
							<li>
								Address : <span className="fw-7">{contact?.address}</span>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
	);
}
