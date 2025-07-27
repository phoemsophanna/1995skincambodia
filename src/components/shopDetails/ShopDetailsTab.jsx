"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { api } from "@/utlis/config";
import axios from "axios";
import { useSelector } from "react-redux";
const LangText = dynamic(() => import("@/util/LangText"), {ssr: false});
export default function ShopDetailsTab({ desc, howToUse, shipping, termCondition }) {
	const [currentTab, setCurrentTab] = useState(1);
	const [returnPolicy, setReturnPolicy] = useState(null);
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
				setReturnPolicy(res.data.data);
			})
			.catch((err) => {
				console.error("Error:", err);
			});
	};

	useEffect(() => {
		fetchData();
	}, [lang]);
	return (
		<section className="flat-spacing-17 pt_0" style={{ maxWidth: "100vw", overflow: "clip" }}>
			<div className="container-full">
				<div className="row">
					<div className="col-12">
						<div className="widget-tabs style-has-border">
							<ul className="widget-menu-tab">
								{[
									{ title: <LangText text="Description" />, active: true },
									{ title: <LangText text="How To Use" />, active: false },
									{ title: <LangText text="Shipping" />, active: false },
									{ title: <LangText text="Return Policy" />, active: false },
								].map((elm, i) => (
									<li key={i} onClick={() => setCurrentTab(i + 1)} className={`item-title ${currentTab == i + 1 ? "active" : ""} `}>
										<span className="inner">{elm.title}</span>
									</li>
								))}
							</ul>
							<div className="widget-content-tab">
								<div className={`widget-content-inner ${currentTab == 1 ? "active" : ""} `}>
									<div className="" dangerouslySetInnerHTML={{ __html: desc }}></div>
								</div>
								<div className={`widget-content-inner ${currentTab == 2 ? "active" : ""} `}>
									<div dangerouslySetInnerHTML={{ __html: howToUse }}></div>
								</div>
								<div className={`widget-content-inner ${currentTab == 3 ? "active" : ""} `}>
									<div className="tf-page-privacy-policy" dangerouslySetInnerHTML={{ __html: shipping ? shipping : "" }}></div>
								</div>
								<div className={`widget-content-inner ${currentTab == 4 ? "active" : ""} `}>
									<div dangerouslySetInnerHTML={{ __html: termCondition ? termCondition : returnPolicy?.description }}></div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
