"use client";
import DashboardNav from "@/components/dashboard/DashboardNav";
import MyAccount from "@/components/dashboard/MyAccount";
import Layout from "@/components/layout/Layout";
import React from "react";
import dynamic from "next/dynamic";
const LangText = dynamic(() => import("@/util/LangText"), {ssr: false});
const MyAccountPage = () => {
	return (
		<Layout>
			<div className="tf-page-title">
				<div className="container-full">
					<div className="heading text-center"><LangText text="My Account" /></div>
				</div>
			</div>
			<section className="flat-spacing-11">
				<div className="container">
					<div className="row">
						<div className="col-lg-12 mb-md-5 mb-0">
							<DashboardNav />
						</div>
						<div className="col-lg-12 mt-4 mt-md-0">
							<MyAccount />
						</div>
					</div>
				</div>
			</section>
		</Layout>
	);
};

export default MyAccountPage;
