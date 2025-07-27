"use client";
import Layout from "@/components/layout/Layout";
import ContactForm from "@/components/othersPages/ContactForm";
import Map from "@/components/othersPages/Map";
import React from "react";
import dynamic from "next/dynamic";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

const Contact = () => {
	return (
		<Layout>
			<div className="tf-page-title style-2">
				<div className="container-full">
					<div className="heading text-center"><LangText text="Contact Us" /></div>
				</div>
			</div>
			<ContactForm />
			<Map />
		</Layout>
	);
};

export default Contact;
