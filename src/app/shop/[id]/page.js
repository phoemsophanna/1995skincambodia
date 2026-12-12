import React from "react";
import ShopDetail from "@/components/shopDetails/ShopDetail";
import { api } from "@/utlis/config";

const ShopDetailPage = async ({ params }) => {
	const { id } = await params;
	return <ShopDetail id={id} />;
};

export async function generateMetadata({ params, searchParams }, parent) {
	// read route params
	const { id } = await params;

	const previousImages = (await parent).openGraph?.images || [];
	let product = null;

	try {
		const res = await fetch(`${api.BASE_URL}/product-detail/${id}`, {
			next: { revalidate: 3000 },
		});
		if (res.ok) {
			product = await res.json();
		}
	} catch (err) {
		console.error("Failed to fetch product metadata:", err);
	}

	const data = product?.data;
	const categoriesTitle =
		data?.categories?.length > 0
			? data.categories.map((val) => val.title).filter(Boolean)
			: [];

	const ogImages = [
		...(data?.imgSrc ? [`${api.RESOURCE}${data.imgSrc}`] : []),
		...previousImages,
	].filter(Boolean);

	return {
		title: data?.title || "1995Skin CAMBODIA",
		description: data?.price
			? `Price: $${data.price}${categoriesTitle.length > 0 ? ` | ${categoriesTitle.join(", ")}` : ""}`
			: "1995Skin Cambodia",
		keywords: ["1995Skin Cambodia", "makeup", "cosmetics", "ecommerce", "matte lipstick", "liquid lipstick", "berry lipstick", "long lasting lipstick"],
		siteName: "1995Skin Cambodia",
		url: api.APP_URL,
		authors: [{ name: "Camgotech", url: "https://camgotech.com" }],
		openGraph: {
			images: ogImages,
		},
	};
}

export default ShopDetailPage;
