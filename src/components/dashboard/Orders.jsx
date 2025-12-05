"use client";
import { api } from "@/utlis/config";
import { formatCurrency } from "@/utlis/numberFormat";
import axios from "axios";
import Cookies from "js-cookie";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function Orders() {
	// State to track the active page
	const [isLoading, setLoading] = useState(false);
	const [paginationList, setPaginationList] = useState([]);
	const [activePage, setActivePage] = useState(`${api.BASE_URL}/order/list?page=1`);

	// Function to handle page click
	const handlePageClick = (url) => {
		if (url) {
			setActivePage(url);
		}
	};
	const [orderList, setOrderList] = useState([]);
	const fetchOrderList = async () => {
		const token = Cookies.get("USER_TOKEN");
		if (token) {
			setLoading(true);
			await axios
				.request({
					method: "get",
					maxBodyLength: Infinity,
					url: activePage,
					headers: {
						"Content-Type": "application/json",
						Authorization: `Bearer ${token}`,
					},
				})
				.then((res) => {
					setOrderList(res.data.data);
					setPaginationList(res.data.links);
				})
				.catch((err) => {
					console.error("Error:", err);
					toast.error("Something went wrong!");
				})
				.finally(() => setLoading(false));
		}
	};

	useEffect(() => {
		fetchOrderList();
	}, [activePage]);

	return (
		<div className="my-account-content account-order">
			<div className="wrap-account-order">
				<div style={{borderRadius: "35px",border: "1px solid #ebebeb",overflow: "hidden"}}>
					<table>
						<thead>
							<tr>
								<th className="fw-6">Order</th>
								<th className="fw-6">Date</th>
								<th className="fw-6">Status</th>
								<th className="fw-6">Total</th>
								<th className="fw-6">Actions</th>
							</tr>
						</thead>
						<tbody>
							{orderList.map((order, index) => (
								<tr className="tf-order-item" key={index}>
									<td>#{order.orderNumber}</td>
									<td>{order.orderAt}</td>
									<td>{order.orderStatus}</td>
									<td>
										{order.currency == "kh" ? `${formatCurrency(order.totalPrice)}៛` : `$${order.totalPrice?.toFixed(2)}`} {" "}
										for {order.orderItems} items
									</td>
									<td>
										<Link
											href={`/my-account-orders/${order.orderNumber}`}
											className="tf-btn btn-fill animate-hover-btn justify-content-center"
										>
											<span>View</span>
										</Link>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				{paginationList.length > 0 ? (
					<ul className="tf-pagination-wrap tf-pagination-list tf-pagination-btn">
						{paginationList?.map((value, index) =>
							value.url ? (
								<li className={activePage === value.url ? "active" : ""} key={index}>
									<a className="pagination-link animate-hover-btn" onClick={() => handlePageClick(value.url)}>
										{value.label === "&laquo; Previous" ? (
											<span className="icon icon-arrow-left" />
										) : value.label === "Next &raquo;" ? (
											<span className="icon icon-arrow-right" />
										) : (
											value.label
										)}
									</a>
								</li>
							) : null
						)}
						{isLoading ? (
							<li className="loading-pagination">
								<div className="text-center">
									<div className="spinner-border" role="status">
										<span className="visually-hidden">Loading...</span>
									</div>
								</div>
							</li>
						) : null}
					</ul>
				) : null}
			</div>
		</div>
	);
}
