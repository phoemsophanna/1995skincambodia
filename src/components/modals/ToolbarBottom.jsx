"use client";
import React from "react";
import CartLength from "../common/CartLength";
import WishlistLength from "../common/WishlistLength";
import Link from "next/link";
import { useContextElement } from "@/context/Context";
import dynamic from "next/dynamic";
const LangText = dynamic(() => import("@/util/LangText"), {ssr: false});

export default function ToolbarBottom() {
	const { user } = useContextElement();
	return (
		<div className="tf-toolbar-bottom type-1150">
			<div className="toolbar-item">
				<Link href="/">
					<div className="toolbar-icon">
						<i className="icon-home" />
					</div>
					<div className="toolbar-label"><LangText text="HOME" /></div>
				</Link>
			</div>
			<div className="toolbar-item">
				<Link href="/shop?filter_by=shop-all">
					<div className="toolbar-icon">
						<i className="icon-shop" />
					</div>
					<div className="toolbar-label"><LangText text="PRODUCTS" /></div>
				</Link>
			</div>
			

			{/* <div className="toolbar-item">
				<Link href={`/wishlist`}>
					<div className="toolbar-icon">
						<i className="icon-heart" />
						<div className="toolbar-count">
							<WishlistLength />
						</div>
					</div>
					<div className="toolbar-label"><LangText text="Wishlist" /></div>
				</Link>
			</div> */}
			
			<div className="toolbar-item">
				<a href="#shoppingCart" data-bs-toggle="modal">
					<div className="toolbar-icon">
						<img src="/images/online-shopping.png" width={20} style={{width: "20px", maxWidth: 'none'}} />
						<div className="toolbar-count">
							<CartLength />
						</div>
					</div>
					<div className="toolbar-label"><LangText text="Cart" /></div>
				</a>
			</div>

			<div className="toolbar-item">
				<Link href={`/contact`}>
					<div className="toolbar-icon">
						<i className="icon-suport-1" />
					</div>
					<div className="toolbar-label"><LangText text="CONTACT US" /></div>
				</Link>
			</div>

			{user ? (
				<div className="toolbar-item">
					<Link href={`my-account`}>
						<div className="toolbar-icon">
							<i className="icon-account" />
						</div>
						<div className="toolbar-label"><LangText text="Account" /></div>
					</Link>
				</div>
			) : (
				<div className="toolbar-item">
					<a href="#login" data-bs-toggle="modal">
						<div className="toolbar-icon">
							<i className="icon-account" />
						</div>
						<div className="toolbar-label"><LangText text="Log in" /></div>
					</a>
				</div>
			)}
		</div>
	);
}
