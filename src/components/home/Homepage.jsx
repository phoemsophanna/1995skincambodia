"use client";
import Features from "@/components/common/Features";
import Categories2 from "@/components/home/Categories2";
import Hero from "@/components/home/Hero";
import Products from "@/components/home/Products";
import ShopGram from "@/components/home/ShopGram";
import Link from "next/link";
import axios from "axios";
import { api } from "@/utlis/config";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Layout from "../layout/Layout";
import Hero2 from "./Hero2";
import Bestseller from "./Bestseller";
import BannerCountdown from "./BannerCountdown";
import Banner from "./Banner";
import Collections from "./Collections";

const Homepage = () => {
	const { lang } = useSelector((state) => state.master);
	const [loading, setLoading] = useState(false);
	const [result, setResult] = useState(null);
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
			{/* <Hero /> */}
			<Hero2 />
			<Banner />
			{/* <div className="flat-title mt-4 mb-4">
				<span className="title home-h3 text-center wow fadeInUp" data-wow-delay="0s">
					{result?.setting?.wTil}
				</span>
				<p className="sub-title line-height-1_6">{result?.setting?.wDesc}</p>
				{result?.setting?.wLink ? (
					<Link href={result?.setting?.wLink} className="tf-btn btn-fill animate-hover-btn radius-none justify-content-center">
						<span>{result?.setting?.wLinkL}</span>
					</Link>
				) : null}
			</div> */}
			{/* <Collection /> */}
			{result?.bestsellers?.length > 0 ? (
				<Bestseller products={result?.bestsellers || []} title={result?.setting?.bTil} desc={result?.setting?.bDesc} />
			) : null}

			{/* {result?.productPromotions?.length > 0 ? (
				<Products
					parentClass="flat-spacing-15 pt_0 pb_40"
					products={result?.productPromotions || []}
					title={result?.setting?.pTil}
					desc={result?.setting?.pDesc}
				/>
			) : null} */}
			{/* {result?.allCategories?.length > 0 ? (
				<Categories2 collections2={result?.allCategories || []} title={result?.setting?.catTil} desc={result?.setting?.catDesc} />
			) : null} */}

			{/* <BannerCountdown /> */}

			<Collections />

			{/* {result?.topCategories?.length > 0 ? (
				<Categories2 collections2={result?.topCategories || []} title={result?.setting?.sCatTil} desc={result?.setting?.sCatDesc} />
			) : null} */}
			{result?.feedbacks?.length > 0 ? (
				<ShopGram
					parentClass="flat-spacing-1 bg_f3f5f5"
					title={result?.setting?.sgTil}
					desc={result?.setting?.sgDesc}
					feedbacks={result?.feedbacks || []}
				/>
			) : null}

			{result?.features?.length > 0 ? (
				<Features parentClass="flat-spacing-1" features={result?.features || []} />
			) : (
				<div className="flat-spacing-1 pb-0 pt-5"></div>
			)}
		</Layout>
	);
};

export default Homepage;
