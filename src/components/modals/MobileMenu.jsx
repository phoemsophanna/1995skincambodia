"use client";
import React, { useEffect, useState } from "react";
import LanguageSelect from "../common/LanguageSelect";
import CurrencySelect from "../common/CurrencySelect";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useContextElement } from "@/context/Context";
import { useDispatch, useSelector } from "react-redux";
import { closeModal } from "@/utlis/closeModal";
import dynamic from "next/dynamic";
import { useTranslation } from "react-i18next";
import { fetchCategoryData, switchLang } from "@/features/masterSlice";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

export default function MobileMenu() {
	const router = useRouter();
	const { categories, contact, lang } = useSelector((state) => state.master);
	const [menuList, setMenuList] = useState([]);
	const { user } = useContextElement();
	const pathname = usePathname();

	const { i18n } = useTranslation();
	const [selected, setSelected] = useState(null);
	const dispatch = useDispatch();

	const toggleLanguage = (language) => {
		dispatch(switchLang(language));
		dispatch(fetchCategoryData(language));
		i18n.changeLanguage(language);
	};

	useEffect(() => {
		if (lang) {
			setSelected(lang);
		} else {
			setSelected("ENG");
		}
	}, [lang]);

	const isMenuActive = (menuItem) => {
		let active = false;
		if (menuItem.href?.includes("/")) {
			if (menuItem.href?.split("/")[1] == pathname.split("/")[1]) {
				active = true;
			}
		}
		if (menuItem.links) {
			menuItem.links?.forEach((elm2) => {
				if (elm2.href?.includes("/")) {
					if (elm2.href?.split("/")[1] == pathname.split("/")[1]) {
						active = true;
					}
				}
				if (elm2.links) {
					elm2.links.forEach((elm3) => {
						if (elm3.href.split("/")[1] == pathname.split("/")[1]) {
							active = true;
						}
					});
				}
			});
		}

		return active;
	};

	useEffect(() => {
		setMenuList([
			{
				id: "dropdown-menu-one",
				label: "HOME",
				href: "/",
				links: [],
			},
			{
				id: "dropdown-menu-one",
				label: "PRODUCTS",
				href: "/shop?filter_by=shop-all",
				links: [],
			},
			{
				id: "dropdown-menu-two",
				label: <LangText text="BESTSELLERS" />,
				href: "/shop?filter_by=bestseller",
				links: [],
			},
			{
				id: "dropdown-menu-two",
				label: "ACCESSORIES",
				href: "/shop?filter_by=accessories",
				links: [],
			},
			{
				id: "dropdown-menu-one",
				label: "ABOUT US",
				href: "/about-us",
				links: [],
			},
			{
				id: "dropdown-menu-one",
				label: "CONTACT US",
				href: "/contact",
				links: [],
			},
			// {
			// 	id: "dropdown-menu-three",
			// 	label: <LangText text="BY CATEGORY" />,
			// 	href: "/shop",
			// 	links: categories?.map((category) => ({ href: `/shop?category=${category.id}-${category.title}`, label: category.title })),
			// },
		]);
	}, [categories]);

	const r = (href) => {
		closeModal("mobileMenu");
		router.push(href);
	};

	const openLogin = () => {
		import("bootstrap")
			.then((bootstrap) => {
				// Close any open offcanvas
				const offcanvasElements = document.querySelectorAll(".offcanvas.show");
				offcanvasElements.forEach((offcanvas) => {
					const offcanvasInstance = bootstrap.Offcanvas.getInstance(offcanvas);
					if (offcanvasInstance) {
						offcanvasInstance.hide();
						// offcanvas.setAttribute("aria-hidden", "true"); // Ensure aria-hidden is set when closed
					}
				});
			})
			.catch((error) => {
				console.error("Error loading Bootstrap:", error);
			});
	};

	return (
		<div className="offcanvas offcanvas-start canvas-mb" id="mobileMenu">
			<span className="icon-close icon-close-popup" data-bs-dismiss="offcanvas" aria-label="Close" />
			<div className="mb-canvas-content">
				<div className="mb-body">
					<ul className="nav-ul-mb" id="wrapper-menu-navigation">
						{menuList.map((item, i) =>
							item.links.length > 0 ? (
								<li key={i} className="nav-mb-item">
									<a
										href={`#${item.id}`}
										className={`mb-menu-link current ${isMenuActive(item) ? "activeMenu" : ""}`}
										data-bs-toggle="collapse"
										aria-expanded="true"
										aria-controls={item.id}
									>
										<span>{item.label}</span>
										<span className="btn-open-sub" />
									</a>
									<div id={item.id} className="collapse show">
										<ul className="sub-nav-menu">
											{item.links.map((subItem, i2) => (
												<li key={i2}>
													{subItem.links ? (
														<>
															<a
																href={`#${subItem.id}`}
																className={`sub-nav-link collapsed  ${isMenuActive(subItem) ? "activeMenu" : ""}`}
																data-bs-toggle="collapse"
																aria-expanded="true"
																aria-controls={subItem.id}
															>
																<span>{subItem.label}</span>
																<span className="btn-open-sub" />
															</a>
															<div id={subItem.id} className="collapse">
																<ul className="sub-nav-menu sub-menu-level-2">
																	{subItem.links.map((innerItem, i3) => (
																		<li key={i3}>
																			<Link href={innerItem.href} className={`sub-nav-link  ${isMenuActive(innerItem) ? "activeMenu" : ""}`}>
																				{innerItem.label}
																			</Link>
																		</li>
																	))}
																</ul>
															</div>
														</>
													) : (
														<a href="#" onClick={() => r(subItem.href)} className={`sub-nav-link ${isMenuActive(subItem) ? "activeMenu" : ""}`}>
															{subItem.label}
														</a>
													)}
												</li>
											))}
										</ul>
									</div>
								</li>
							) : (
								<li key={i} className="nav-mb-item">
									<a href="#" onClick={() => r(item.href)} className="mb-menu-link">
										{item.label}
									</a>
								</li>
							)
						)}
					</ul>
					<div className="mb-other-content mt-4">
						<div className="mb-notice">
							<a href="#" onClick={() => r("/contact")} className="text-need">
								<LangText text="Need help ?" />
							</a>
						</div>
						<ul className="mb-info">
							<li>
								<LangText text="Email" />: <b>{contact?.email}</b>
							</li>
							<li>
								<LangText text="Phone" />: <b>{contact?.phoneNumber}</b>
							</li>
						</ul>
						<ul className="tf-top-bar_item tf-social-icon d-flex gap-10 mt-3">
							<li>
								<a href="#" className="box-icon w_28 round social-facebook bg_line">
									<i className="icon fs-12 icon-fb" />
								</a>
							</li>
							<li>
								<a href="#" className="box-icon w_28 round social-instagram bg_line">
									<i className="icon fs-12 icon-instagram" />
								</a>
							</li>
							<li>
								<a href="#" className="box-icon w_28 round social-telegram bg_line">
									<img width="14" alt="" src="/images/telegram-plane-brands-solid.svg" />
								</a>
							</li>

							<li>
								<a href="#" className="box-icon w_28 round social-tiktok bg_line">
									<i className="icon fs-12 icon-tiktok" />
								</a>
							</li>
						</ul>
						<div className="mb-notice mt-3">
							<a href="#" className="text-need">
								Language
							</a>
						</div>
						<div className="tf-languages">
							<button type="button" className={`btn-flag${selected === "KHM" ? ' active' : ''} ms-0`} onClick={() => toggleLanguage("KHM")}>
								<img src="/images/country/kh.svg" alt="" />
							</button>
							<button type="button" className={`btn-flag${selected === "ENG" ? ' active' : ''}`} onClick={() => toggleLanguage("ENG")}>
								<img src="/images/country/us.svg" alt="" />
							</button>
						</div>
					</div>
				</div>
				<div className="mb-bottom">
					{!user ? (
						<a href="#login" data-bs-toggle="modal" className="site-nav-icon" onClick={openLogin}>
							<i className="icon icon-account" />
							<LangText text="Login | Create an Account" />
						</a>
					) : (
						<a href="#" onClick={() => r("/my-account")} className="site-nav-icon">
							<i className="icon icon-account" />
							{user?.name}
						</a>
					)}
				</div>
			</div>
		</div>
	);
}
