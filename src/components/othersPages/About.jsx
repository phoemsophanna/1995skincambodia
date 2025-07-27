"use client";
import { api } from "@/utlis/config";
import React from "react";

export default function About({ list }) {
	return (
		<>
			{list?.map((value, index) =>
				index % 2 == 0 ? (
					<section key={index} className="flat-spacing-23 flat-image-text-section">
						<div className="container">
							<div className="tf-grid-layout md-col-2 tf-img-with-text style-4">
								<div className="tf-image-wrap">
									<img
										className="lazyload w-100"
										data-src={value?.image ? `${api.RESOURCE}${value?.image}` : "/images/collections/collection-69.jpg"}
										alt="collection-img"
										src={value?.image ? `${api.RESOURCE}${value?.image}` : "/images/collections/collection-69.jpg"}
										width={600}
										height={499}
										style={{ height: "499px", objectFit: "cover" }}
									/>
								</div>
								<div className="tf-content-wrap px-0 d-flex justify-content-center w-100">
									<div>
										<div className="heading">{value?.title}</div>
										<div className="text" dangerouslySetInnerHTML={{__html: value?.desc}}></div>
									</div>
								</div>
							</div>
						</div>
					</section>
				) : (
					<section key={index} className="flat-spacing-23 flat-image-text-section">
						<div className="container">
							<div className="tf-grid-layout md-col-2 tf-img-with-text style-4">
								<div className="tf-content-wrap px-0 d-flex justify-content-center w-100">
									<div>
										<div className="heading">{value?.title}</div>
										<div className="text" dangerouslySetInnerHTML={{__html: value?.desc}}></div>
									</div>
								</div>
								<div className="tf-image-wrap">
									<img
										className="lazyload w-100"
										data-src={value?.image ? `${api.RESOURCE}${value?.image}` : "/images/collections/collection-69.jpg"}
										alt="collection-img"
										src={value?.image ? `${api.RESOURCE}${value?.image}` : "/images/collections/collection-69.jpg"}
										width={600}
										height={499}
										style={{ height: "499px", objectFit: "cover" }}
									/>
								</div>
							</div>
						</div>
					</section>
				)
			)}
		</>
	);
}
