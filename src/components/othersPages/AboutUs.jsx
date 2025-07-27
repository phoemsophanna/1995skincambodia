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
			<Hero banner={model} />
			<FlatTitle title={model?.title} desc={model?.description} />
			<div className="container">
				<div className="line"></div>
			</div>
			<About list={aboutList} />
			<div className="container mb_40">
				<div className="line"></div>
			</div>
			<ShopGram feedbacks={feedbacks} title={setting?.sgTil} desc={setting?.sgDesc} />
		</Layout>
	);
};

export default AboutUs;
