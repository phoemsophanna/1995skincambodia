"use client";
import { useState } from "react";

import { useContextElement } from "@/context/Context";
import CountdownComponent from "../common/Countdown";
import Link from "next/link";
import { api } from "@/utlis/config";
import { formatCurrency } from "@/utlis/numberFormat";
export const ProductCardWishlist = ({ product }) => {
	const [currentImage, setCurrentImage] = useState(product.imgSrc);
	const { setQuickAddItem, addToWishlist, isAddedtoWishlist, removeFromWishlist, selectedCurrency } = useContextElement();

	return (
		<div className="card-product fl-item" key={product.id}>
			<div className="card-product-wrapper">
				<Link href={`/shop/${product.id}`} className="product-img">
					<img
						className="lazyload img-product"
						data-src={`${api.RESOURCE}${product.imgSrc}`}
						src={`${api.RESOURCE}${product.imgSrc}`}
						alt="image-product"
						width={720}
						height={1005}
					/>
					<img
						className="lazyload img-hover"
						data-src={`${api.RESOURCE}${product.imgHoverSrc ? product.imgHoverSrc : product.imgSrc}`}
						src={`${api.RESOURCE}${product.imgHoverSrc ? product.imgHoverSrc : product.imgSrc}`}
						alt="image-product"
						width={720}
						height={1005}
					/>
				</Link>
				<div className="list-product-btn type-wishlist">
					<a onClick={() => removeFromWishlist(product.id)} className="box-icon bg_white wishlist">
						<span className="tooltip">Remove Wishlist</span>
						<span className="icon icon-delete" />
					</a>
				</div>

				<div className="list-product-btn">
					<a
						href="#quick_add"
						onClick={() => setQuickAddItem(product.id)}
						data-bs-toggle="modal"
						className="box-icon bg_white quick-add tf-btn-loading"
					>
						<span className="icon icon-bag" />
						<span className="tooltip">Quick Add</span>
					</a>
					<a onClick={() => addToWishlist(product.id)} className="box-icon bg_white wishlist btn-icon-action">
						<span className={`icon icon-heart ${isAddedtoWishlist(product.id) ? "added" : ""}`} />
						<span className="tooltip">{isAddedtoWishlist(product.id) ? "Already Wishlisted" : "Add to Wishlist"}</span>
						<span className="icon icon-delete" />
					</a>
				</div>
				{product.countdown && (
					<div className="countdown-box">
						<div className="js-countdown">
							<CountdownComponent />
						</div>
					</div>
				)}
				{product.sizes && (
					<div className="size-list">
						{product.sizes.map((size) => (
							<span key={size}>{size}</span>
						))}
					</div>
				)}
			</div>
			<div className="card-product-info">
				<Link href={`/shop/${product.id}`} className="title link">
					{product.title}
				</Link>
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
				{product.colors && (
					<ul className="list-color-product">
						{product.colors.map((color) => (
							<li
								className={`list-color-item color-swatch ${currentImage == color.imgSrc ? "active" : ""} `}
								key={color.name}
								onMouseOver={() => setCurrentImage(color.imgSrc)}
							>
								<span className="tooltip">{color.name}</span>
								<span className={`swatch-value ${color.colorClass}`} />
								<img className="lazyload" data-src={color.imgSrc} src={color.imgSrc} alt="image-product" width={720} height={1005} />
							</li>
						))}
					</ul>
				)}
			</div>
		</div>
	);
};
