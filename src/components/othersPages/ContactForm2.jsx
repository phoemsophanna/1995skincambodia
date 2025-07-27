"use client";
import { socialLinksWithBorder } from "@/data/socials";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import dynamic from "next/dynamic";
import useRecaptcha from "@/util/useRecaptcha";
import { useFormik } from "formik";
import * as Yup from "yup";
import ReCAPTCHA from "react-google-recaptcha";
import { api } from "@/utlis/config";
import axios from "axios";
import toast from "react-hot-toast";

const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

export default function ContactForm2() {
	const { contact } = useSelector((state) => state.master);
	const { capchaToken, recaptchaRef, handleRecaptcha } = useRecaptcha();

	const [isLoading, setLoading] = useState(false);
	const contactForm = useFormik({
		enableReinitialize: true,

		initialValues: {
			name: "",
			email: "",
			number: "",
			subject: "",
			text: "",
		},
		validationSchema: Yup.object().shape({
			name: Yup.string().required("Please enter your name!"),
			email: Yup.string().required("Please enter your email!"),
			number: Yup.string().required("Please enter your number!"),
			subject: Yup.string().required("Please enter your subject!"),
			text: Yup.string().required("Please enter your text!"),
		}),
		onSubmit: async (values) => {
			setLoading(true);
			await axios
				.request({
					method: "post",
					maxBodyLength: Infinity,
					url: `${api.BASE_URL}/send-email`,
					headers: {
						"Content-Type": "application/json",
					},
					data: values,
				})
				.then((res) => {
					if (res.data.status === 200) {
						toast.success(res.data.message);
						values.name = "";
						values.email = "";
						values.number = "";
						values.subject = "";
						values.text = "";
					} else {
						toast.error(res.data.message);
					}
				})
				.catch((err) => {
					console.error("Error:", err);
					toast.error("Something went wrong!");
				})
				.finally(() => {
					recaptchaRef.current?.reset();
					setLoading(false);
				});
		},
	});

	return (
		<section className="bg_grey-7 flat-spacing-9">
			<div className="container">
				<div className="flat-title">
					<span className="title">Get in Touch</span>
					<p className="sub-title text_black-2">If you’ve got great products your making or looking to work with us then drop us a line.</p>
				</div>
				<div>
					<form
						onSubmit={(e) => {
							e.preventDefault();
							contactForm.handleSubmit();
							return false;
						}}
						className="mw-705 mx-auto text-center form-contact"
						id="contactform"
						method="post"
					>
						<div className="d-flex gap-15 mb_15">
							<fieldset className="w-100">
								<input
									type="text"
									name="name"
									id="name"
									placeholder="Name *"
									onChange={contactForm.handleChange}
									onBlur={contactForm.handleBlur}
									value={contactForm.values.name}
								/>
								{contactForm.errors.name && contactForm.touched.name ? <span className="error-input">{contactForm.errors.name}</span> : null}
							</fieldset>
							<fieldset className="w-100">
								<input
									type="text"
									name="number"
									id="phoneNumber"
									placeholder="Phone Number *"
									onChange={contactForm.handleChange}
									onBlur={contactForm.handleBlur}
									value={contactForm.values.number}
								/>
								{contactForm.errors.number && contactForm.touched.number ? <span className="error-input">{contactForm.errors.number}</span> : null}
							</fieldset>
						</div>
						<div className="d-flex gap-15 mb_15">
							<fieldset className="w-100">
								<input
									type="email"
									autoComplete="abc@xyz.com"
									name="email"
									id="email"
									placeholder="Email *"
									onChange={contactForm.handleChange}
									onBlur={contactForm.handleBlur}
									value={contactForm.values.email}
								/>
								{contactForm.errors.email && contactForm.touched.email ? <span className="error-input">{contactForm.errors.email}</span> : null}
							</fieldset>
							<fieldset className="w-100">
								<input
									type="text"
									name="subject"
									id="subject"
									placeholder="Subject *"
									onChange={contactForm.handleChange}
									onBlur={contactForm.handleBlur}
									value={contactForm.values.subject}
								/>
								{contactForm.errors.subject && contactForm.touched.subject ? <span className="error-input">{contactForm.errors.subject}</span> : null}
							</fieldset>
						</div>
						<div className="mb_15">
							<textarea
								placeholder="Message"
								name="text"
								id="text"
								cols={30}
								rows={10}
								onChange={contactForm.handleChange}
								onBlur={contactForm.handleBlur}
								value={contactForm.values.text}
							/>
							{contactForm.errors.text && contactForm.touched.text ? <span className="error-input">{contactForm.errors.text}</span> : null}
						</div>
						<div className="send-wrap row justify-content-between align-items-center">
							<div className="col-lg-6">
								<ReCAPTCHA ref={recaptchaRef} sitekey="6LcfXFYrAAAAAEnPo5R773zI8_CZskVXioTPhdim" onChange={handleRecaptcha} />
							</div>
							<div className="col-lg-4">
								{isLoading ? (
									<button type="button" className="tf-btn w-100 radius-3 btn-fill animate-hover-btn justify-content-center">
										Sending...
										<div className="spinner-border spinner-border-sm text-light" role="status">
											<span className="visually-hidden">Loading...</span>
										</div>
									</button>
								) : (
									<button type="submit" className="tf-btn w-100 radius-3 btn-fill animate-hover-btn justify-content-center" disabled={!capchaToken}>
										Send
									</button>
								)}
							</div>
						</div>
					</form>
				</div>
			</div>
		</section>
	);
}
