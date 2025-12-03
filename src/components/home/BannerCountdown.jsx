import React from "react";

import CountdownComponent from "@/components/common/Countdown";
import Link from "next/link";
import { api } from "@/utlis/config";
export default function BannerCountdown(props) {
	const { countDown } = props;
	return (
		<>
			<section className="tf-hero-image-liquid">
				<div className="container">
					<div style={{width: "100%",overflow: "hidden", borderRadius: "30px"}}>
						<img
							className="lazyload"
							data-src={`${api.RESOURCE}${countDown?.image}`}
							alt="img-banner"
							loading="lazy"
							src={`${api.RESOURCE}${countDown?.image}`}
							width={1800}
							height={775}
						/>
						{
							countDown?.isDate ? (
								<div className="box-content">
									<div className="container wow fadeInUp" data-wow-delay="0s">
										<h2 className="heading">
											{ countDown?.titleEnd ? countDown?.titleEnd : "" }
										</h2>
										<p>{ countDown?.subtitleEnd ? countDown?.subtitleEnd : "" }</p>
										<div className="tf-countdown">
											{/* style-rectangle */}
											<div className="js-countdown">
												<CountdownComponent fullLabel={true} targetDate={countDown?.end_date} />
											</div>
										</div>
										<Link href={`/shop/${countDown?.productId}`} className="tf-btn btn-fill btn-md animate-hover-btn radius-5">
											{countDown?.labelEnd ? countDown?.labelEnd : 'Shop Now'}
										</Link>
									</div>
								</div>
							) : (
								<div className="box-content">
									<div className="container wow fadeInUp" data-wow-delay="0s">
										<h2 className="heading">
											{ countDown?.title ? countDown?.title : "" }
										</h2>
										<p>{ countDown?.subtitle ? countDown?.subtitle : "" }</p>
										<div className="tf-countdown">
											{/* style-rectangle */}
											<div className="js-countdown">
												<CountdownComponent fullLabel={true} targetDate={null} />
											</div>
										</div>
										<Link href={`/shop/${countDown?.productId}`} className="tf-btn btn-fill btn-md animate-hover-btn radius-5">
											{countDown?.label ? countDown?.label : 'Shop Now'}
										</Link>
									</div>
								</div>
							)
						}
						
					</div>
				</div>
			</section>
		</>
	);
}
