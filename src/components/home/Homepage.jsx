"use client";
import Features from "@/components/common/Features";
import ShopGram from "@/components/home/ShopGram";
import axios from "axios";
import { api } from "@/utlis/config";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Layout from "../layout/Layout";
import Hero2 from "./Hero2";
import Hero3 from "./Hero3";
import Bestseller from "./Bestseller";
import Banner from "./Banner";
import Collections from "./Collections";

const Homepage = () => {
	const { lang } = useSelector((state) => state.master);
	const [loading, setLoading] = useState(false);
	const [result, setResult] = useState(null);
	const promotion = [
		{ id: 1, promotionThumb: "/images/Promo-1.jpg", promotionHeadText: "" },
		{ id: 2, promotionThumb: "/images/Promo-2.jpg", promotionHeadText: "" }
	];
	const fetchSliders = async () => {
		setLoading(true);
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/homepage`,
				headers: {
					"Content-Type": "application/json",
					"Accept-Language": lang,
				},
			})
			.then((res) => {
				setResult(res.data.results);
			})
			.catch((err) => {
				console.error("Error:", err);
			})
			.finally(() => setLoading(false));
	};

	useEffect(() => {
		fetchSliders();
	}, [lang]);

	return (
		<Layout>
			<style>
				{`
					.header-default {
						position: fixed;
						top: 0 !important;
						background-color: transparent;
					}

					#header .box-nav-ul .item-link::before {
						background-color: #fff;
					}

					#header .box-nav-ul .item-link:hover {
						color: #fff;
					}
				`}
			</style>
			<Hero2 />
			{/* {result ? <Banner title={result?.setting?.npTil} thumbnail={result?.setting?.npThumb} /> : null} */}
			{result?.bestsellers?.length > 0 ? (
				<Bestseller products={result?.bestsellers || []} title={result?.setting?.bTil} desc={result?.setting?.bDesc} />
			) : null}
			<Hero3 />
			<Collections products={promotion || []} title={result?.setting?.pTil} desc={result?.setting?.pDesc} />
			{result?.productPromotions?.length > 0 ? (
				<Collections products={result?.productPromotions || []} title={result?.setting?.pTil} desc={result?.setting?.pDesc} />
			) : null}

			{result?.feedbacks?.length > 0 ? (
				<ShopGram
					parentClass={`flat-spacing-1 ${result?.productPromotions?.length > 0 ? 'bg_f3f5f5' : 'bg_f3f5f5 pb_70' }`}
					title={result?.setting?.sgTil}
					desc={result?.setting?.sgDesc}
					feedbacks={result?.feedbacks || []}
				/>
			) : null}
			{/* {result?.features?.length > 0 ? (
				<Features parentClass="flat-spacing-1" features={result?.features || []} />
			) : (
				<div className="flat-spacing-1 pb-0 pt-5"></div>
			)} */}
		</Layout>
	);
};

export default Homepage;
