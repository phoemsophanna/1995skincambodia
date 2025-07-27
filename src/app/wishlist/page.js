"use client";
import Layout from "@/components/layout/Layout";
import Wishlist from "@/components/othersPages/Wishlist";
import React from "react";
import dynamic from "next/dynamic";
const LangText = dynamic(() => import("@/util/LangText"), {ssr: false});
 
const WishlistPage = () => {
	return (
		<Layout>
			<div className="tf-page-title ">
				<div className="container-full">
					<div className="heading text-center"><LangText text="YOUR WISHLIST" /></div>
				</div>
			</div>
            <Wishlist LangText={LangText} />
		</Layout>
	);
};

export default WishlistPage;
