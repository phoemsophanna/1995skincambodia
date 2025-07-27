import Layout from "@/components/layout/Layout";
import Checkout from "@/components/othersPages/Checkout";
import LangText from "@/util/LangText";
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
