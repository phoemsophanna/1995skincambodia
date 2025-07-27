"use client";
import Context from "@/context/Context";
import Header from "../header/Header";
import SearchModal from "../modals/SearchModal";
import QuickView from "../modals/QuickView";
import QuickAdd from "../modals/QuickAdd";
import ShopCart from "../modals/ShopCart";
import MobileMenu from "../modals/MobileMenu";
import Login from "../modals/Login";
import Register from "../modals/Register";
import ResetPass from "../modals/ResetPass";
import ToolbarBottom from "../modals/ToolbarBottom";
import dynamic from "next/dynamic";
const Footer1 = dynamic(() => import("../footer/Footer1"), {ssr: false});
import { useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import { useSelector } from "react-redux";
import NewsletterModal from "../modals/NewsletterModal";
import Topbar1 from "../header/Topbar1";
import Header2 from "../header/Header2";

const Layout = ({ children }) => {
	const [a, setA] = useState("ENG");
	const { lang } = useSelector((state) => state.master);
	useEffect(() => {
		const initializeDirection = () => {
			const direction = localStorage.getItem("direction");

			if (direction) {
				const parsedDirection = JSON.parse(direction);
				document.documentElement.dir = parsedDirection.dir;
				document.body.classList.add(parsedDirection.dir);
			} else {
				document.documentElement.dir = "ltr";
			}
		};

		initializeDirection();
	}, []); // Only runs once on component mount

	useEffect(() => {
		setA(lang);
	}, [lang]);

	return (
		<>
			<Context>
				<div id="wrapper" className={a == 'KHM' ? 'khmer_language' : ''}>
					<Topbar1 />
					<Header2 />
					{/* <Header /> */}
					{children}
					<Footer1 />
				</div>
				<SearchModal />
				<Login />
				<Register />
				<ResetPass />
				<ShopCart />
				<QuickAdd />
				<MobileMenu />
				<ToolbarBottom />
				<QuickView />
				<NewsletterModal />
				<Toaster position="bottom-center" reverseOrder={false} />
			</Context>
		</>
	);
};

export default Layout;
