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

	// fetch data
	const product = await fetch(`${api.BASE_URL}/product-detail/${id}`, { next: { revalidate: 3000 } }).then((res) => res.json());

	// optionally access and extend (rather than replace) parent metadata
	const previousImages = (await parent).openGraph?.images || [];

	const categoriesTitle = product.data?.categories?.length > 0 ? product.data.categories.map((val) => val.title) : [];

	return {
		title: product?.data?.title,
		description: `Price: $${product?.data?.price}${categoriesTitle.length > 0 ? ` | ${categoriesTitle.join(", ")}` : ""}`,
		keywords: ["1995Skin Cambodia", "makeup", "cosmetics", "ecommerce", "matte lipstick", "liquid lipstick", "berry lipstick", "long lasting lipstick"],
		siteName: "1995Skin Cambodia",
		url: api.APP_URL,
		authors: [{ name: "Camgotech", url: "https://camgotech.com" }],
		openGraph: {
			images: [product?.data?.imgSrc ? `${api.RESOURCE}${product.data.imgSrc}` : null, ...previousImages],
		},
	};
}

export default ShopDetailPage;
