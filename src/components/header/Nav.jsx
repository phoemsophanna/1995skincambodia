"use client";
import React from "react";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useSelector } from "react-redux";
import { api } from "@/utlis/config";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

export default function Nav({ isArrow = true, textColor = "", Linkfs = "" }) {
	const { categories, advertisement } = useSelector((state) => state.master);

	return (
		<>
			{" "}
			<li className="menu-item">
				<a href="#" className={`item-link ${Linkfs} ${textColor}`}>
					<LangText text="MENU" />
				</a>
				<div className="sub-menu mega-menu">
					<div className="container">
						<div className="row">
							<div className="col-lg-2">
								<div className="mega-menu-item">
									<Link href={`/shop?filter_by=shop-all`}>
										<div className="menu-heading"><LangText text="SHOP ALL" /></div>
									</Link>
								</div>
							</div>
							<div className="col-lg-2">
								<div className="mega-menu-item">
									<Link href={`/shop?filter_by=bestseller`}>
										<div className="menu-heading"><LangText text="BESTSELLERS" /></div>
									</Link>
								</div>
							</div>
							<div className="col-lg-2">
								<div className="mega-menu-item">
									<div className="menu-heading"><LangText text="BY CATEGORY" /></div>
									<ul className="menu-list">
										{categories.map((link, linkIndex) => (
											<li key={linkIndex}>
												<Link href={`/shop?category=${link.id}-${link.title}`} className={`menu-link-text link`}>
													{link.title}
												</Link>
											</li>
										))}
									</ul>
								</div>
							</div>
							{advertisement?.map((value, index) => (
								<div className="col-lg-3" key={index}>
									<div className="collection-item hover-img">
										<div className="collection-inner">
											<Link href={value.linkTo} target={value.isStaticLink ? "_self" : "_blank"} className="collection-image img-style">
												<img
													className="lazyload"
													data-src={value.image ? `${api.RESOURCE}${value.image}` : "/images/collections/collection-1.jpg"}
													alt="collection-demo-1"
													src={value.image ? `${api.RESOURCE}${value.image}` : "/images/collections/collection-1.jpg"}
													width="1000"
													height="1215"
												/>
											</Link>
										</div>
										<div className="collection-item-wrapper">
											<Link href={value.linkTo} target={value.isStaticLink ? "_self" : "_blank"} className="collection-item-title">
												{value.title}
											</Link>
											<p className="collection-item-p" dangerouslySetInnerHTML={{ __html: value.subtitle }}></p>
											<Link href={value.linkTo} target={value.isStaticLink ? "_self" : "_blank"} className="tf-btn btn-line">
												{value.redirectLabel ? value.redirectLabel : "SHOP NOW"}
											</Link>
										</div>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</li>
		</>
	);
}
