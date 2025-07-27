"use client";
import { useContextElement } from "@/context/Context";
import { useEffect, useState } from "react";
import { ProductCardWishlist } from "../shopCards/ProductCardWishlist";
import Link from "next/link";
import axios from "axios";
import { api } from "@/utlis/config";
import { useSelector } from "react-redux";

export default function Wishlist({LangText}) {
	const { wishList } = useContextElement();
	const [wishListItems, setWishListItems] = useState([]);
	const { lang } = useSelector((state) => state.master);
	const fetchProductRelated = async (wishList) => {
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/product-wishlist?ids=${wishList}`,
				headers: {
					"Content-Type": "application/json",
					"Accept-Language": lang,
				},
			})
			.then((res) => {
				setWishListItems(res.data.data);
			})
			.catch((err) => {
				console.error("Error:", err);
			});
	};
	useEffect(() => {
		if (wishList) {
			const ids = wishList.join(",");			
			fetchProductRelated(ids);
		}
	}, [wishList]);

	return (
		<section className="flat-spacing-2">
			<div className="container">
				<div className="grid-layout wrapper-shop" data-grid="grid-4">
					{wishListItems.map((elm, i) => (
						<ProductCardWishlist key={i} product={elm} />
					))}
				</div>
				{!wishListItems.length && (
					<>
						<div className="row align-items-center w-100" style={{ rowGap: "20px" }}>
							<div className="col-lg-3 col-md-6 fs-18"><LangText text="Your wishlist is empty" /></div>
							<div className="col-lg-3  col-md-6">
								<Link href={`/shop`} className="tf-btn btn-fill animate-hover-btn radius-3 w-100 justify-content-center">
									<LangText text="Explore Products!" />
								</Link>
							</div>
						</div>
					</>
				)}
			</div>
		</section>
	);
}
