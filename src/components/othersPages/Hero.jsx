import { api } from "@/utlis/config";
import React from "react";

export default function Hero({ banner }) {
	return (
		<section className="tf-slideshow about-us-page position-relative">
			<div className="banner-wrapper">
				<img className="lazyload" src={`${api.RESOURCE}${banner?.image}`} data-="" alt="image-collection" width={2000} height={1262} />

				<div className="box-content text-center">
					<div className="container">
						<div className="text text-white" dangerouslySetInnerHTML={{__html: banner?.bannerTitle}}></div>
					</div>
				</div>
			</div>
		</section>
	);
}
