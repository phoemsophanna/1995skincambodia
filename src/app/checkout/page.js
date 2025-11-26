import Layout from "@/components/layout/Layout";
import Checkout from "@/components/othersPages/Checkout";
import LangText from "@/util/LangText";
import { api } from "@/utlis/config";
import React from "react";

const CheckoutPage = () => {
	return (
		<Layout>
			<div className="tf-page-title">
				<div className="container-full">
					<div className="heading text-center"><LangText text="CHECK OUT" /></div>
				</div>
			</div>
            <Checkout />
		</Layout>
	);
};

export default CheckoutPage;

export async function generateMetadata({ params, searchParams }, parent) {
	return {
		title: "CHECKOUT | 1995SKIN CAMBODIA",
		description: "BEAUTY BEGINS HERE-DISCOVER, CREATES, GLOW",
		keywords: ["1995Skin Cambodia", "makeup", "cosmetics", "ecommerce", "matte lipstick", "liquid lipstick", "berry lipstick", "long lasting lipstick"],
		siteName: "1995Skin Cambodia",
		url: api.APP_URL,
		authors: [{ name: "Camgotech", url: "https://camgotech.com" }],
		openGraph: {
			images: ['images/logo/1995-SKin-camboida.png'],
		},
	};
}
