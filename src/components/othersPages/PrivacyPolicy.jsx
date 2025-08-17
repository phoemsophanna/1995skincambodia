"use client";
import { api } from "@/utlis/config";
import axios from "axios";
import React, { useEffect, useState } from "react";
import Layout from "@/components/layout/Layout";
import LangText from "@/util/LangText";
import { useSelector } from "react-redux";

const PrivacyPolicy = () => {
	const [model, setModel] = useState(null);
	const { lang } = useSelector((state) => state.master);

	const fetchData = async () => {
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/privacy-policy-page`,
				headers: {
					"Content-Type": "application/json",
					"Accept-Language": lang,
				},
			})
			.then((res) => {
				setModel(res.data.data);
			})
			.catch((err) => {
				console.error("Error:", err);
			});
	};

	useEffect(() => {
		fetchData();
	}, [lang]);
	return (
		<Layout>
			{/* page-title */}
			<div className="tf-page-title style-2" style={{backgroundImage: `url('${api.UPLOAD}/preview-banner?page=PRIVACY_POLICY')`}}>
				<div className="container-full">
					<div className="heading text-center">
						<LangText text="Privacy Policy" />
					</div>
				</div>
			</div>
			{/* /page-title */}
			{/* main-page */}
			<section className="flat-spacing-25">
				<div className="container">
					<div className="tf-main-area-page" dangerouslySetInnerHTML={{ __html: model?.description }}></div>
				</div>
			</section>
		</Layout>
	);
};

export default PrivacyPolicy;
