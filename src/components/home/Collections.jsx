"use client";
import { api } from "@/utlis/config";
import dynamic from "next/dynamic";
import Link from "next/link";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

export default function Collections({ products, title, desc }) {
	return (
		<section className="flat-spacing-1">
			<div className="container">
				<div className="flat-title mb-5" style={{ gap: 0 }}>
					<span className="title h2 line-height-1">{title}</span>
					<p className="sub-title line-height-1_6">{desc}</p>
				</div>
				<div className="row">
					{products.map((product, index) => (
						<div key={index} className={`${products.length > 1 ? "col-md-6 " : ""}col-12${index === 0 ? "" : " mt-md-0 mt-5"}`}>
							<div className="collection-item-v4 st-lg style-2 hover-img">
								<div className="collection-inner">
									<Link href={`/shop/${product.id}`} className="collection-image img-style ceramic-collection o-hidden">
										<img
											className="lazyload"
											data-src={`${api.RESOURCE}${product.promotionThumb}`}
											alt={product.promotionHeadText}
											src={`${api.RESOURCE}${product.promotionThumb}`}
											width={800}
											height={584}
										/>
									</Link>
									<div className="collection-content wow fadeInUp" data-wow-delay="0s">
										<h5 className="heading" dangerouslySetInnerHTML={{ __html: product.promotionHeadText }}></h5>
										<p className="subtext">{product.title}</p>
										<Link href={`/shop/${product.id}`} className="fade-item fade-item-3 tf-btn btn-fill animate-hover-btn btn-xl radius-3">
											<span><LangText text='Shop now' /></span>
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
