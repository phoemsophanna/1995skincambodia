"use client";
import { useState } from "react";
import React from "react";

import { useContextElement } from "@/context/Context";
import Link from "next/link";
import { api } from "@/utlis/config";
import { formatCurrency } from "@/utlis/numberFormat";
export default function Productcard23({ product }) {
	const [currentImage, setCurrentImage] = useState(product.imgSrc);
	const { setQuickViewItem } = useContextElement();
	const { setQuickAddItem, addToWishlist, isAddedtoWishlist, addToCompareItem, isAddedtoCompareItem, selectedCurrency } = useContextElement();
	return (
		<div className="card-product list-layout">
			<div className="card-product-wrapper">
				<Link href={`/shop/${product.id}`} className="product-img">
					<img
						className="lazyload img-product"
						data-src={`${api.RESOURCE}${product.imgSrc}`}
						src={`${api.RESOURCE}${currentImage}`}
						alt="image-product"
						width={720}
						height={1005}
					/>
					<img
						className="lazyload img-hover"
						data-src={product.imgHoverSrc ? `${api.RESOURCE}${product.imgHoverSrc}` : `${api.RESOURCE}${product.imgSrc}`}
						src={product.imgHoverSrc ? `${api.RESOURCE}${product.imgHoverSrc}` : `${api.RESOURCE}${product.imgSrc}`}
						alt="image-product"
						width={720}
						height={1005}
					/>
				</Link>
			</div>
			<div className="card-product-info">
				<a href="#" className="title link">
					{product.title}
				</a>
				{selectedCurrency?.value == "kh" ? (
					product?.discount ? (
						<div style={{ display: "flex" }}>
							<span className="new-price">{formatCurrency((product.price - product.discount) * selectedCurrency.exchangeRate)}៛</span>
							<span className="old-price" style={{ marginLeft: "25px" }}>
								{formatCurrency(product.price * selectedCurrency.exchangeRate)}៛
							</span>
						</div>
					) : (
						<span className="price">{formatCurrency(product.price * selectedCurrency.exchangeRate)}៛</span>
					)
				) : product?.discount ? (
					<div style={{ display: "flex" }}>
						<span className="new-price">${(product.price - product.discount).toFixed(2)}</span>
						<span className="old-price" style={{ marginLeft: "25px" }}>
							${product.price.toFixed(2)}
						</span>
					</div>
				) : (
					<span className="price">${product.price.toFixed(2)}</span>
				)}
				<p className="description">{product.overview}</p>
				<div className="list-product-btn">
					<a
						href="#quick_add"
						onClick={() => setQuickAddItem(product.id)}
						data-bs-toggle="modal"
						className="box-icon quick-add style-3 hover-tooltip"
					>
						<span className="icon icon-bag" />
						<span className="tooltip">Quick add</span>
					</a>
					<a onClick={() => addToWishlist(product.id)} className="box-icon wishlist style-3 hover-tooltip">
						<span className={`icon icon-heart ${isAddedtoWishlist(product.id) ? "added" : ""}`} />
						<span className="tooltip">{isAddedtoWishlist(product.id) ? "Already Wishlisted" : "Add to Wishlist"}</span>
					</a>
				</div>
			</div>
		</div>
	);
}
