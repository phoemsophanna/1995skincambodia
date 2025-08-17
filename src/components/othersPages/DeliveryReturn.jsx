"use client";
import React, { useEffect, useState } from "react";
import Layout from "../layout/Layout";
import { useSelector } from "react-redux";
import axios from "axios";
import { api } from "@/utlis/config";
import LangText from "@/util/LangText";

const DeliveryReturn = () => {
	const [model, setModel] = useState(null);
	const { lang } = useSelector((state) => state.master);

	const fetchData = async () => {
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/delivery-information-page`,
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
			<div className="tf-page-title style-2" style={{backgroundImage: `url('${api.UPLOAD}/preview-banner?page=RETURN_PAGE')`}}>
				<div className="container-full">
					<div className="heading text-center">
						<LangText text="Delivery Return" />
					</div>
				</div>
			</div>
			{/* /page-title */}
			{/* main-page */}
			<section className="flat-spacing-25">
				<div className="container">
					<div className="tf-main-area-page tf-page-delivery" dangerouslySetInnerHTML={{ __html: model?.description }}></div>
				</div>
			</section>
		</Layout>
	);
};

export default DeliveryReturn;
