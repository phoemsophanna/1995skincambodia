"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

export default function Map2() {
	const { contact } = useSelector((state) => state.master);
  const [c, setC] = useState(null);
  useEffect(() => {
		setC(contact);
	}, [contact]);
	return (
		<section className="flat-spacing-9 contact_page bg_f3f5f5">
			<div className="container">
				<div className="tf-grid-layout gap-0 lg-col-2">
					<div className="tf-content-right">
						<div className="sticky-top">
							<h5 className="mb_20">
								<LangText text="Visit Our Store" />
							</h5>
							<div className="mb_20">
								<p className="mb_15">
									<strong>
										<LangText text="Phone" />
									</strong>
								</p>
								<p>{c?.phoneNumber}</p>
							</div>
							<div className="mb_20">
								<p className="mb_15">
									<strong>
										<LangText text="Email" />
									</strong>
								</p>
								<p>{c?.email}</p>
							</div>
							<div className="mb_20">
								<p className="mb_15">
									<strong>
										<LangText text="Open Time" />
									</strong>
								</p>
								<p>{c?.workingDay}</p>
							</div>
							<div className="mb_20">
								<p className="mb_15">
									<strong>
										<LangText text="Address" />
									</strong>
								</p>
								<p style={{ maxWidth: "400px" }} className="address">{c?.address}</p>
							</div>
							<div>
								<ul className="tf-social-icon d-flex gap-10">
									{c?.facebook ? (
										<li>
											<Link href={c?.facebook} target="_blank" className="box-icon w_34 social-facebook social-line">
												<i className="icon fs-14 icon-fb" />
											</Link>
										</li>
									) : null}
									{c?.telegram ? (
										<li>
											<Link href={c?.telegram} target="_blank" className="box-icon w_34 social-twiter social-line">
												<img src="/images/telegram-plane-brands-solid.svg" width={16} alt="" />
											</Link>
										</li>
									) : null}
									{c?.instagram ? (
										<li>
											<Link href={c?.instagram} target="_blank" className="box-icon w_34 social-instagram social-line">
												<i className="icon fs-14 icon-instagram" />
											</Link>
										</li>
									) : null}
									{c?.tiktok ? (
										<li>
											<Link href={c?.tiktok} target="_blank" className="box-icon w_34 social-tiktok social-line">
												<i className="icon fs-14 icon-tiktok" />
											</Link>
										</li>
									) : null}
									{c?.youtube ? (
										<li>
											<Link href={c?.youtube} target="_blank" className="box-icon w_34 social-pinterest social-line">
												<i className="icon fs-14 icon-youtube" />
											</Link>
										</li>
									) : null}
								</ul>
							</div>
						</div>
					</div>
          			<div id="embed_map" className="w-100" dangerouslySetInnerHTML={{__html: contact?.embedMap }}></div>
				</div>
			</div>
		</section>
	);
}
