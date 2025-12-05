"use client";
import React, { useEffect, useState } from "react";
import Layout from "../layout/Layout";
import Details8 from "./Details8";
import ShopDetailsTab from "./ShopDetailsTab";
import ShopGram from "../home/ShopGram";
import Products from "./Products";
import { api } from "@/utlis/config";
import axios from "axios";
import { useSelector } from "react-redux";
import dynamic from "next/dynamic";
import Link from "next/link";
import Tab2 from "./Tab2";
const LangText = dynamic(() => import("@/util/LangText"), {ssr: false});

const ShopDetail = ({ id }) => {
    const { lang } = useSelector((state) => state.master);
	const [product, setProduct] = useState(null);
	const [productRelated, setProductRelated] = useState([]);
	const fetchProduct = async () => {
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/product-detail/${id}`,
				headers: {
					"Content-Type": "application/json",
					"Accept-Language": lang,
				},
			})
			.then((res) => {            
				const result = res.data.data;
				result.productQty = result.quantity + result.customPrices.reduce((a,c) => {return a + c.quantity}, 0);
				setProduct(result);
			})
			.catch((err) => {
				console.error("Error:", err);
			});
	};

	const fetchProductRelated = async () => {
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/product-related/${id}`,
				headers: {
					"Content-Type": "application/json",
					"Accept-Language": lang,
				},
			})
			.then((res) => {
				setProductRelated(res.data.data);
			})
			.catch((err) => {
				console.error("Error:", err);
			});
	};

	useEffect(() => {
		fetchProduct();
		fetchProductRelated();
	}, [lang]);

	return product ? (
		<Layout>
			<div className="tf-page-title" style={{backgroundImage: `url('${api.UPLOAD}/preview-banner?page=SHOPPING_DETAIL_PAGE')`}}>
				<div className="container-full">
					<div className="heading text-center"><LangText text={"PRODUCT DETAIL"} /></div>
					{/* <p className="text-center text-2 text_black-2 mt_5">
						Shop through our latest selection of Fashion
					</p> */}
				</div>
			</div>
			<Details8 product={product} />
			{/* <Tab2 desc={product?.description} howToUse={product?.howToUse} shipping={product?.shipping} termCondition={product?.termCondition} /> */}
			{/* <ShopDetailsTab desc={product?.description} howToUse={product?.howToUse} shipping={product?.shipping} termCondition={product?.termCondition} /> */}
			{/* <ShopGram parentClass="flat-spacing-1 pt_0" title={<LangText text="Customer Feedback" />} desc="" /> */}
			<Products products={productRelated} />
		</Layout>
	) : null;
};

export default ShopDetail;
