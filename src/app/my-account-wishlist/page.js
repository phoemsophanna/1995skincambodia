import DashboardNav from "@/components/dashboard/DashboardNav";
import Wishlist from "@/components/dashboard/Wishlist";
import Layout from "@/components/layout/Layout";
import React from "react";

const MyAccountWishlist = () => {
	return (
		<Layout>
			<div className="tf-page-title">
				<div className="container-full">
					<div className="heading text-center">My Account Wishlist</div>
				</div>
			</div>
			<section className="flat-spacing-11">
				<div className="container">
					<div className="row g-4">
						<div className="col-lg-12 mb-md-5 mb-0">
							<DashboardNav />
						</div>
						<div className="col-lg-12 mt-4 mt-md-0">
							<Wishlist />
						</div>
					</div>
				</div>
			</section>
		</Layout>
	);
};

export default MyAccountWishlist;
