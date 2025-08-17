"use client";
import ShopGram from "@/components/home/ShopGram";
import Layout from "@/components/layout/Layout";
import About from "@/components/othersPages/About";
import FlatTitle from "@/components/othersPages/FlatTitle";
import Hero from "@/components/othersPages/Hero";
import { api } from "@/utlis/config";
import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const AboutUs = () => {
	const { lang } = useSelector((state) => state.master);
	const [aboutList, setAboutList] = useState([]);
	const [feedbacks, setFeedbacks] = useState([]);
	const [setting, setSetting] = useState(null);
	const [model, setModel] = useState(null);
	const fetchAboutPage = async () => {
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/about-page`,
				headers: {
					"Content-Type": "application/json",
					"Accept-Language": lang,
				},
			})
			.then((res) => {
				setModel(res.data.data.aboutUs);
				setAboutList(res.data.data.aboutList);
				setFeedbacks(res.data.data.feedbacks);
				setSetting(res.data.data.setting);
			})
			.catch((err) => {
				console.error("Error:", err);
			});
	};

	useEffect(() => {
		fetchAboutPage();
		return () => setAboutList([]);
	}, [lang]);

	return (
		<Layout>
			<div className="tf-page-title style-2" style={{backgroundImage: `url('${api.UPLOAD}/preview-banner?page=ABOUT_PAGE')`}}>
				<div className="container">
					<div className="heading text-center">ABOUT US</div>
				</div>
			</div>
			<section className="flat-spacing-12">
				<div className="container">
					<div className="tf-timeline-wrap position-relative">
						<div className="tf-timeline-line" />
						{model ? (
							<div className="tf-timeline-item z-2 position-relative">
								<div className="tf-timeline-inner d-flex align-items-center justify-content-between tf-timeline-content-end">
									<span className="tf-timeline-time">ABOUT US</span>
									<div className="tf-timeline-content">
										<div className="tf-timeline-label fw-7">{model?.title}</div>
										<h4 className="tf-timeline-title" dangerouslySetInnerHTML={{ __html: model?.bannerTitle }}></h4>
										<div className="tf-timeline-description">{model?.description}</div>
									</div>
									<div className="tf-timeline-image">
										<img className="lazyload" data-="" alt="image" src={`${api.RESOURCE}${model?.image}`} width={800} height={593} />
									</div>
								</div>
							</div>
						) : null}
						{aboutList.map((value, index) =>
							index % 2 == 0 ? (
								<div className="tf-timeline-item z-2 position-relative" key={index}>
									<div className="tf-timeline-inner d-flex align-items-center justify-content-between">
										<span className="tf-timeline-time">{value?.title}</span>
										<div className="tf-timeline-content">
											<div className="tf-timeline-label fw-7">PHASE {index + 1}</div>
											<h4 className="tf-timeline-title">{value?.title}</h4>
											<div className="tf-timeline-description" dangerouslySetInnerHTML={{ __html: value?.desc }}></div>
										</div>
										<div className="tf-timeline-image">
											<img
												className="lazyload"
												data-=""
												alt="image"
												src={value?.image ? `${api.RESOURCE}${value?.image}` : "/images/collections/collection-69.jpg"}
												width={800}
												height={593}
											/>
										</div>
									</div>
								</div>
							) : (
								<div className="tf-timeline-item z-2 position-relative" key={index}>
									<div className="tf-timeline-inner d-flex align-items-center justify-content-between tf-timeline-content-end">
										<span className="tf-timeline-time">{value?.title}</span>
										<div className="tf-timeline-content">
											<div className="tf-timeline-label fw-7">PHASE {index + 1}</div>
											<h4 className="tf-timeline-title">{value?.title}</h4>
											<div className="tf-timeline-description" dangerouslySetInnerHTML={{ __html: value?.desc }}></div>
										</div>
										<div className="tf-timeline-image">
											<img
												className="lazyload"
												data-=""
												alt="image"
												src={value?.image ? `${api.RESOURCE}${value?.image}` : "/images/collections/collection-69.jpg"}
												width={800}
												height={593}
											/>
										</div>
									</div>
								</div>
							)
						)}
					</div>
				</div>
			</section>
			{/* <Hero banner={model} />
			<FlatTitle title={model?.title} desc={model?.description} />
			<div className="container">
				<div className="line"></div>
			</div>
			<About list={aboutList} />
			<div className="container mb_40">
				<div className="line"></div>
			</div>
			<ShopGram feedbacks={feedbacks} title={setting?.sgTil} desc={setting?.sgDesc} /> */}
		</Layout>
	);
};

export default AboutUs;
