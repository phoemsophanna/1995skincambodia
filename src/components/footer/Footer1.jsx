"use client";
import React, { useEffect } from "react";

import Link from "next/link";
import { useSelector } from "react-redux";
import { useContextElement } from "@/context/Context";

import dynamic from "next/dynamic";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

export default function Footer1({ bgColor = "" }) {
	const { user } = useContextElement();
	const { contact } = useSelector((state) => state.master);
	useEffect(() => {
		const headings = document.querySelectorAll(".footer-heading-moblie");

		const toggleOpen = (event) => {
			const parent = event.target.closest(".footer-col-block");

			parent.classList.toggle("open");
		};

		headings.forEach((heading) => {
			heading.addEventListener("click", toggleOpen);
		});

		// Clean up event listeners when the component unmounts
		return () => {
			headings.forEach((heading) => {
				heading.removeEventListener("click", toggleOpen);
			});
		};
	}, []); // Empty dependency array means this will run only once on mount

	return (
		<footer id="footer" className={`footer md-pb-70 ${bgColor}`}>
			<div className="footer-wrap" style={{ position: "relative", overflow: "hidden" }}>
				<div className="footer-body" style={{ position: "relative", zIndex: 1 }}>
					<div className="container">
						<div className="row">
							{/* <div className="col-xl-3 col-12">
								<div className="footer-infor">
									<div className="footer-heading">
										<h6>
											HAILEY CAMBODIA
										</h6>
									</div>
									<p style={{ maxWidth: "300px" }}>
										{contact?.aboutCompany}
									</p>
								</div>
							</div> */}
							<div className="col-xl-4 col-12 footer-col-block">
								<div className="footer-heading footer-heading-desktop">
									<h6>
										{/* <LangText text="ABOUT US" /> */}
										1995SKIN
									</h6>
								</div>
								<div className="footer-heading footer-heading-moblie">
									<h6>
										{/* <LangText text="ABOUT US" /> */}
										1995SKIN
									</h6>
								</div>
								<ul className="footer-menu-list tf-collapse-content">
									{[
										{ href: "/about-us", text: <LangText text="About Us" /> },
										{ href: "/faq", text: <LangText text="FAQ’s" /> },
										// { href: "/delivery-return", text: <LangText text="Returns" /> },
										{ href: "/contact", text: <LangText text="Contact Us" /> },
									].map((link, index) => (
										<li key={index}>
											<Link href={link.href} className="footer-menu_item">
												{link.text}
											</Link>
										</li>
									))}
								</ul>
							</div>
							<div className="col-xl-4 col-12 footer-col-block">
								<div className="footer-heading footer-heading-desktop">
									<h6>
										<LangText text="ORDER" />
									</h6>
								</div>
								<div className="footer-heading footer-heading-moblie">
									<h6>
										<LangText text="ORDER" />
									</h6>
								</div>
								<ul className="footer-menu-list tf-collapse-content">
									<li>
										<Link href="/shop?filter_by=shop-all" className="footer-menu_item">
											<LangText text="Products" />
										</Link>
									</li>
									<li>
										{user ? (
											<Link href="/my-account" className="footer-menu_item">
												<LangText text="My Account" />
											</Link>
										) : (
											<a href="#login" data-bs-toggle="modal" className="footer-menu_item">
												<LangText text="My Account" />
											</a>
										)}
									</li>
									<li>
										<Link href="/privacy-policy" className="footer-menu_item">
											<LangText text="Privacy Policy" />
										</Link>
									</li>
									<li>
										<Link href="/terms-conditions" className="footer-menu_item">
											<LangText text="Terms & Conditions" />
										</Link>
									</li>
								</ul>
							</div>

							<div className="col-xl-4 col-12">
								<div className="footer-newsletter footer-col-block">
									<div className="footer-heading footer-heading-desktop">
										<h6 style={{ textTransform: "uppercase" }}>
											<LangText text="Contact Us" />
										</h6>
									</div>
									<div className="footer-heading footer-heading-moblie">
										<h6 style={{ textTransform: "uppercase" }}>
											<LangText text="Contact Us" />
										</h6>
									</div>
									<div className="footer-infor tf-collapse-content">
										<ul>
											<li>
												<p>
													<LangText text="Phone" />: <Link href={`tel:${contact?.phoneNumber}`}>{contact?.phoneNumber}</Link>
												</p>
											</li>
											<li>
												<p>
													<LangText text="Email" />: <Link href={`mailto:${contact?.email}`}>{contact?.email}</Link>
												</p>
											</li>
											<li>
												<p>
													<LangText text="Address" />: {contact?.address}
												</p>
											</li>
										</ul>
										<ul className="tf-top-bar_item tf-social-icon d-flex gap-10 mt-3">
											{contact?.facebook ? (
												<li>
													<Link href={contact?.facebook} target="_blank" className="box-icon w_28 round social-facebook bg_line">
														<i className="icon fs-12 icon-fb" />
													</Link>
												</li>
											) : null}
											{contact?.instagram ? (
												<li>
													<Link href={contact?.instagram} target="_blank" className="box-icon w_28 round social-instagram bg_line">
														<i className="icon fs-12 icon-instagram" />
													</Link>
												</li>
											) : null}
											{contact?.telegram ? (
												<li>
													<Link href={contact?.telegram} target="_blank" className="box-icon w_28 round social-telegram bg_line">
														<img width="14" alt="" src="/images/telegram-plane-brands-solid.svg" />
													</Link>
												</li>
											) : null}
											{contact?.tiktok ? <li>
												<Link href={contact?.tiktok} target="_blank" className="box-icon w_28 round social-tiktok bg_line">
													<i className="icon fs-12 icon-tiktok" />
												</Link>
											</li> : null}

											{contact?.youtube ? <li>
												<Link href={contact?.youtube} target="_blank" className="box-icon w_28 round social-pinterest bg_line">
													<i className="icon fs-12 icon-youtube" />
												</Link>
											</li> : null}
										</ul>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div
					className="footer-bottom"
					style={{
						position: "relative",
						zIndex: 1,
						...(contact?.isChristmas ? { borderTop: "none" } : {}),
					}}
				>
					<div className="container">
						<div className="row">
							<div className="col-12">
								<div className="footer-bottom-wrap d-flex gap-20 flex-wrap justify-content-between align-items-center">
									<div className="footer-menu_item">
										© {new Date().getFullYear()} 1995SKIN CAMBODIA. All Rights Reserved <span className="copy-right-split">|</span> <span className="copy-right"> Designed by:{" "}
										<a href="https://www.camgotech.com" target="_blank">
											www.camgotech.com
										</a>
										</span>
									</div>
									<div className="footer-menu_item">
										We accept:{" "}
										<img src="/images/payments/aba_bank.svg" alt="accept-payment" height="14px" style={{ marginTop: "-2px", marginLeft: "5px" }} />
										<img src="/images/payments/khqr.svg" alt="accept-payment" height="14px" style={{ marginTop: "-2px", marginLeft: "5px" }} />
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				{contact?.isChristmas ? (
					<div
						style={{
							position: "absolute",
							left: 0,
							right: 0,
							bottom: 0,
							width: "100%",
							pointerEvents: "none",
							zIndex: 0,
						}}
					>
						<img
							src="/images/christmas_footer.webp"
							alt="Christmas Footer"
							style={{
								width: "100%",
								height: "auto",
								maxHeight: "100%",
								display: "block",
								objectFit: "cover",
								objectPosition: "bottom center",
							}}
						/>
					</div>
				) : null}
			</div>
		</footer>
	);
}
