import DashboardNav from "@/components/dashboard/DashboardNav";
import OrderDetails from "@/components/dashboard/OrderDetails";
import Layout from "@/components/layout/Layout";
import React from "react";

const MyAccountOrderDetail = async ({ params }) => {
	const { id } = await params;
	return (
		<Layout>
			<div className="tf-page-title">
				<div className="container-full">
					<div className="heading text-center">My Orders</div>
				</div>
			</div>
			<section className="flat-spacing-11">
				<div className="container">
					<div className="row">
						<div className="col-lg-12 mb-md-5 mb-0">
							<DashboardNav />
						</div>
						<div className="col-lg-12 mt-4 mt-md-0">
							<OrderDetails orderNumber={id} />
						</div>
					</div>
				</div>
			</section>
		</Layout>
	);
};

export default MyAccountOrderDetail;
