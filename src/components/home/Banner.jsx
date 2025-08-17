"use client";
import { api } from "@/utlis/config";
import dynamic from "next/dynamic";
import Link from "next/link";
import React from "react";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

export default function Banner({title, thumbnail}) {
	return (
		<section className="flat-spacing-1">
			<div className="container">
				<div className="collection-item-v4 style-2 hover-img">
					<div className="collection-inner">
						<Link href={`/shop?filter_by=new-arrival`} className="collection-image img-style ceramic-collection o-hidden">
							<img
								className="lazyload"
								data-src={`${api.RESOURCE}${thumbnail}`}
								alt="collection-img"
								src={`${api.RESOURCE}${thumbnail}`}
								width={1600}
								height={571}
							/>
						</Link>
						<div className="collection-content text-right wow fadeInUp" data-wow-delay="0s">
							<h5 className="heading" dangerouslySetInnerHTML={{__html: title}}></h5>
							<Link href={`/shop?filter_by=new-arrival`} className="fade-item fade-item-3 tf-btn btn-fill animate-hover-btn btn-xl radius-3">
								<span><LangText text='Shop now' /></span>
							</Link>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
