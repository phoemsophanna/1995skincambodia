"use client";
import { useEffect, useState } from "react";

import { useContextElement } from "@/context/Context";
import CountdownComponent from "../common/Countdown";
import Link from "next/link";
import { api } from "@/utlis/config";
import { formatCurrency } from "@/utlis/numberFormat";
export const ProductCard = ({ product }) => {
	const [currentImage, setCurrentImage] = useState(product.imgSrc);
	const { setQuickAddItem, addToWishlist, isAddedtoWishlist, selectedCurrency } = useContextElement();
	useEffect(() => {
		setCurrentImage(product.imgSrc);
	}, [product]);

	return (
		<div className="card-product fl-item" key={product.id}>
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
				{product.discount ? <div className="on-sale-wrap">
					<span className="discount">{parseInt((product.discount / product.price) * 100)}%</span>
				</div> : null}
				{product.soldOut ? (
					<div className="sold-out">
						<span>Sold out</span>
					</div>
				) : (
					<>
						<div className="list-product-btn">
							{!product.isSet ? <a
								href="#quick_add"
								onClick={() => setQuickAddItem(product.id)}
								data-bs-toggle="modal"
								className="box-icon bg_white quick-add tf-btn-loading"
							>
								<span className="icon icon-bag" />
								<span className="tooltip">Quick Add</span>
							</a> : null}
							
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
						{product.sizes?.length > 0 ? (
							<div className="size-list">
								{product.sizes.map((size) => (
									<span key={size}>{size}</span>
								))}
							</div>
						) : null}
					</>
				)}
			</div>
			<div className="card-product-info">
				<Link href={`/shop/${product.id}`} className="title link line-clamp">
					{product.title}
				</Link>
				<p className="desc">{product?.desc}</p>
				{product?.shades?.length > 0 ? <p className="shade_count">{product?.shades} Shades</p> : null }
				
				{selectedCurrency?.value == "kh" ? (
					product?.discount ? (
						<div className="product-pricing">
							<span className="new-price">{formatCurrency((product.price - product.discount) * selectedCurrency.exchangeRate)}៛</span>
							<span className="old-price" style={{ marginLeft: "25px" }}>
								{formatCurrency(product.price * selectedCurrency.exchangeRate)}៛
							</span>
						</div>
					) : (
						<span className="price">{formatCurrency(product.price * selectedCurrency.exchangeRate)}៛</span>
					)
				) : product?.discount ? (
					<div className="product-pricing">
						<span className="new-price">${(product.price - product.discount).toFixed(2)}</span>
						<span className="old-price" style={{ marginLeft: "25px" }}>
							${product.price.toFixed(2)}
						</span>
					</div>
				) : (
					<span className="price">${product.price.toFixed(2)}</span>
				)}
			</div>
		</div>
	);
};
