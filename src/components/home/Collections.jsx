import { slidesData2 } from "@/data/categories";
import Link from "next/link";

export default function Collections() {
	return (
		<section className="flat-spacing-1">
			<div className="container">
				<div className="flat-title mb-5" style={{ gap: 0 }}>
					<span className="title h2 line-height-1">PRODUCT PROMOTION</span>
					<p className="sub-title line-height-1_6">Hailey provide you promotion in this month.</p>
				</div>
				<div className="row">
					{slidesData2.map((slide, index) => (
						<div key={index} className={`col-md-6 col-12${index === 0 ? '' : ' mt-md-0 mt-5'}`}>
							<div className="collection-item-v4 st-lg style-2 hover-img">
								<div className="collection-inner">
									<Link href={`/shop/35`} className="collection-image img-style ceramic-collection o-hidden">
										<img className="lazyload" data-src={slide.imgSrc} alt={slide.imgAlt} src={slide.imgSrc} width={800} height={584} />
									</Link>
									<div className="collection-content wow fadeInUp" data-wow-delay="0s">
										<h5 className="heading">Get Discount <span>30%</span> OFF</h5>
										<p className="subtext">{slide.heading}</p>
										<Link href={`/shop/35`} className="fade-item fade-item-3 tf-btn btn-fill animate-hover-btn btn-xl radius-3">
											<span>Shop now</span>
										</Link>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
