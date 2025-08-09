import Link from "next/link";
import React from "react";

export default function Banner() {
	return (
		<section className="flat-spacing-1">
			<div className="container">
				<div className="collection-item-v4 style-2 hover-img">
					<div className="collection-inner">
						<Link href={`/shop?filter_by=new-arrival`} className="collection-image img-style ceramic-collection o-hidden">
							<img
								className="lazyload"
								data-src="/images/slider/banner-countdown.jpg"
								alt="collection-img"
								src="/images/slider/banner-countdown.jpg"
								width={1600}
								height={571}
							/>
						</Link>
						<div className="collection-content text-right wow fadeInUp" data-wow-delay="0s">
							<h5 className="heading">New Arrival <br/> Products</h5>
							<Link href={`/shop?filter_by=new-arrival`} className="fade-item fade-item-3 tf-btn btn-fill animate-hover-btn btn-xl radius-3">
								<span>Shop now</span>
							</Link>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
