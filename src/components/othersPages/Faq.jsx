"use client";
import Layout from "@/components/layout/Layout";
import Faq1 from "@/components/othersPages/Faq1";
import Faq2 from "@/components/othersPages/Faq2";
import Faq3 from "@/components/othersPages/Faq3";
import { api } from "@/utlis/config";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import dynamic from "next/dynamic";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

function Faq() {
	const { lang } = useSelector((state) => state.master);
	const [faq1, setFaq1] = useState([]);
	const [faq2, setFaq2] = useState([]);
	const [faq3, setFaq3] = useState([]);
	const fetchFaqPage = async () => {
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/faqs`,
				headers: {
					"Content-Type": "application/json",
					"Accept-Language": lang,
				},
			})
			.then((res) => {
				setFaq1(res.data.data.faqSI);
				setFaq2(res.data.data.faqPI);
				setFaq3(res.data.data.faqOR);
			})
			.catch((err) => {
				console.error("Error:", err);
			});
	};

	useEffect(() => {
		fetchFaqPage();
	}, [lang]);
	return (
		<Layout>
			{/* page-title */}
			<div className="tf-page-title style-2" style={{backgroundImage: `url('${api.UPLOAD}/preview-banner?page=FAQ_PAGE')`}}>
				<div className="container-full">
					<div className="heading text-center"><LangText text="FAQ" /></div>
				</div>
			</div>
			{/* /page-title */}
			{/* FAQ */}
			<section className="flat-spacing-11">
				<div className="container">
					<div className="tf-accordion-wrap d-flex justify-content-between">
						<div className="box">
							<div className="tf-accordion-link-list w-100 sticky-top radius-10 border-line" style={{borderRadius: "25px"}}>
								{faq1.length > 0 ? (
									<div className="tf-link-item">
										<a className="d-flex justify-content-between align-items-center line" href="#shopping-information">
											<h6 className="fw-5"><LangText text="Shopping Information" /></h6>
											<div className="icon">
												<i className="icon-arrow1-top-left" />
											</div>
										</a>
									</div>
								) : null}
								{faq2.length > 0 ? (
									<div className="tf-link-item">
										<a className="d-flex justify-content-between align-items-center line" href="#payment-information">
											<h6 className="fw-5"><LangText text="Payment Information" /></h6>
											<div className="icon">
												<i className="icon-arrow1-top-left" />
											</div>
										</a>
									</div>
								) : null}
								{faq3.length > 0 ? (
									<div className="tf-link-item">
										<a className="d-flex justify-content-between align-items-center line" href="#order-returns">
											<h6 className="fw-5"><LangText text="Order Returns" /></h6>
											<div className="icon">
												<i className="icon-arrow1-top-left" />
											</div>
										</a>
									</div>
								) : null}

								<div className="tf-link-item">
									<Link className="d-flex justify-content-between align-items-center" href={`/contact`}>
										<h6 className="fw-5"><LangText text="Contact us" /></h6>
										<div className="icon">
											<i className="icon-arrow1-top-left" />
										</div>
									</Link>
								</div>
							</div>
						</div>
						<div className="content">
                            {faq1.length > 0 ? <Faq1 faqs={faq1} /> : null}
                            {faq2.length > 0 ? <Faq2 faqs={faq2} /> : null}
                            {faq3.length > 0 ? <Faq3 faqs={faq3} /> : null}
						</div>
					</div>
				</div>
			</section>
		</Layout>
	);
}

export default Faq;
