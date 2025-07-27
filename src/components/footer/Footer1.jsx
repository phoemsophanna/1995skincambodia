"use client";
import React, { useEffect, useRef, useState } from "react";

import axios from "axios";
import LanguageSelect from "../common/LanguageSelect";
import CurrencySelect from "../common/CurrencySelect";

import { aboutLinks, footerLinks, paymentImages } from "@/data/footerLinks";
import Link from "next/link";
import { useSelector } from "react-redux";
import { useContextElement } from "@/context/Context";

import dynamic from "next/dynamic";
import toast from "react-hot-toast";
import { api } from "@/utlis/config";
import { useFormik } from "formik";
import * as Yup from "yup";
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

	const [isLoading, setLoading] = useState(false);
	const contactForm = useFormik({
		enableReinitialize: true,

		initialValues: {
			email: "",
		},
		validationSchema: Yup.object().shape({
			email: Yup.string().required("Please enter your email!"),
		}),
		onSubmit: async (values) => {
			setLoading(true);
			await axios
				.request({
					method: "post",
					maxBodyLength: Infinity,
					url: `${api.BASE_URL}/subscript-email`,
					headers: {
						"Content-Type": "application/json",
					},
					data: values,
				})
				.then((res) => {
					if (res.data.status === 200) {
						toast.success(res.data.message);
						values.email = "";
					} else {
						toast.error(res.data.message);
					}
				})
				.catch((err) => {
					console.error("Error:", err);
					toast.error("Something went wrong!");
					setLoading(false);
				})
				.finally(() => {
					setLoading(false);
				});
		},
	});

	return (
		<footer id="footer" className={`footer md-pb-70 ${bgColor}`}>
			<div className="footer-wrap">
				<div className="footer-body">
					<div className="container-full">
						<div className="row">
							<div className="col-xl-3 col-12">
								<div className="footer-infor">
									<div className="footer-logo">
										<Link href={`/`}>
											<img alt="image" src="/images/logo/logo.svg" width="136" height="21" />
										</Link>
									</div>
									<ul>
										<li>
											<p style={{ maxWidth: "300px" }}>
												<LangText text="Address" />: {contact?.address}
											</p>
										</li>
										<li>
											<p>
												<LangText text="Email" />: <Link href={`mailto:${contact?.email}`}>{contact?.email}</Link>
											</p>
										</li>
										<li>
											<p>
												<LangText text="Phone" />: <Link href={`tel:${contact?.phoneNumber}`}>{contact?.phoneNumber}</Link>
											</p>
										</li>
									</ul>
									<Link href={`/contact`} className="tf-btn btn-line">
										<LangText text="Get direction" />
										<i className="icon icon-arrow1-top-left" />
									</Link>
									<ul className="tf-social-icon d-flex gap-10">
										{contact?.facebook ? (
											<li>
												<Link href={contact?.facebook} target="_blank" className="box-icon w_34 social-facebook social-line">
													<i className="icon fs-14 icon-fb" />
												</Link>
											</li>
										) : null}
										{contact?.telegram ? (
											<li>
												<Link href={contact?.telegram} target="_blank" className="box-icon w_34 social-twiter social-line">
													<img src="/images/telegram-plane-brands-solid.svg" width={16} alt="" />
												</Link>
											</li>
										) : null}
										{contact?.instagram ? (
											<li>
												<Link href={contact?.instagram} target="_blank" className="box-icon w_34 social-instagram social-line">
													<i className="icon fs-14 icon-instagram" />
												</Link>
											</li>
										) : null}
										{contact?.tiktok ? (
											<li>
												<Link href={contact?.tiktok} target="_blank" className="box-icon w_34 social-tiktok social-line">
													<i className="icon fs-14 icon-tiktok" />
												</Link>
											</li>
										) : null}
										{contact?.youtube ? (
											<li>
												<Link href={contact?.youtube} target="_blank" className="box-icon w_34 social-pinterest social-line">
													<i className="icon fs-14 icon-youtube" />
												</Link>
											</li>
										) : null}
									</ul>
								</div>
							</div>
							<div className="col-xl-3 col-12 footer-col-block">
								<div className="footer-heading footer-heading-desktop">
									<h6>
										<LangText text="ABOUT US" />
									</h6>
								</div>
								<div className="footer-heading footer-heading-moblie">
									<h6>
										<LangText text="ABOUT US" />
									</h6>
								</div>
								<ul className="footer-menu-list tf-collapse-content">
									{[
										{ href: "/about-us", text: <LangText text="About Us" /> },
										{ href: "/faq", text: <LangText text="FAQ’s" /> },
										{ href: "/delivery-return", text: <LangText text="Returns" /> },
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
							<div className="col-xl-3 col-12 footer-col-block">
								<div className="footer-heading footer-heading-desktop">
									<h6>
										<LangText text="CUSTOMER CARE" />
									</h6>
								</div>
								<div className="footer-heading footer-heading-moblie">
									<h6>
										<LangText text="CUSTOMER CARE" />
									</h6>
								</div>
								<ul className="footer-menu-list tf-collapse-content">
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
										<Link href="/wishlist" className="footer-menu_item">
											<LangText text="My Wishlist" />
										</Link>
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

							<div className="col-xl-3 col-12">
								<div className="footer-newsletter footer-col-block">
									<div className="footer-heading footer-heading-desktop">
										<h6>
											<LangText text="SIGN UP FOR EMAIL" />
										</h6>
									</div>
									<div className="footer-heading footer-heading-moblie">
										<h6>
											<LangText text="SIGN UP FOR EMAIL" />
										</h6>
									</div>
									<div className="tf-collapse-content">
										<div className="footer-menu_item">
											<LangText text="subscript_desc" />
										</div>
										<form
											className="form-newsletter subscribe-form"
											action="#"
											method="post"
											acceptCharset="utf-8"
											onSubmit={(e) => {
												e.preventDefault();
												contactForm.handleSubmit();
												return false;
											}}
										>
											<div className="subscribe-content">
												<fieldset className="email">
													<input
														type="email"
														name="email"
														className="subscribe-email"
														placeholder="Enter your email...."
														tabIndex={0}
														aria-required="true"
														autoComplete="abc@xyz.com"
														onChange={contactForm.handleChange}
														onBlur={contactForm.handleBlur}
														value={contactForm.values.email}
													/>
												</fieldset>
												<div className="button-submit">
													{isLoading ? (
														<button className="subscribe-button tf-btn btn-sm radius-3 btn-fill btn-icon animate-hover-btn" type="button">
															Sending...
															<div className="spinner-border spinner-border-sm text-light" role="status">
																<span className="visually-hidden">Loading...</span>
															</div>
														</button>
													) : (
														<button className="subscribe-button tf-btn btn-sm radius-3 btn-fill btn-icon animate-hover-btn" type="submit">
															Subscribe
															<i className="icon icon-arrow1-top-left" />
														</button>
													)}
												</div>
											</div>
											{contactForm.errors.email && contactForm.touched.email ? <span className="error-input">{contactForm.errors.email}</span> : null}
											<div className="subscribe-msg" />
										</form>
										<div className="tf-cur">
											<div className="tf-currencies">
												<CurrencySelect />
											</div>
											<div className="tf-languages">
												<LanguageSelect />
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="footer-bottom">
					<div className="container-full">
						<div className="row">
							<div className="col-12">
								<div className="footer-bottom-wrap d-flex gap-20 flex-wrap justify-content-between align-items-center">
									<div className="footer-menu_item">© {new Date().getFullYear()} AMORE BEAUTY. All Rights Reserved</div>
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
			</div>
		</footer>
	);
}
