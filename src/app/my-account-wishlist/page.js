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
					<div className="row">
						<div className="col-lg-3">
							<DashboardNav />
						</div>
						<div className="col-lg-9 mt-4 mt-md-0">
							<Wishlist />
						</div>
					</div>
				</div>
			</section>
		</Layout>
	);
};

export default MyAccountWishlist;
