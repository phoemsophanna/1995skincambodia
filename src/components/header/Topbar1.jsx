"use client";
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { fetchCategoryData, switchLang } from "@/features/masterSlice";

export default function Topbar1() {
	const dispatch = useDispatch();
	const { lang, contact, announcement } = useSelector((state) => state.master);
	const { i18n } = useTranslation();
	const [selected, setSelected] = useState(null);

	const toggleLanguage = (language) => {
		dispatch(switchLang(language));
		dispatch(fetchCategoryData(language));
		i18n.changeLanguage(language);
	};

	useEffect(() => {
		if (lang) {
			setSelected(lang);
		} else {
			setSelected("KHM");
		}
	}, [lang]);

	return (
		<div className="tf-top-bar bg_white line">
			<div className="px_15 lg-px_40">
				<div className="tf-top-bar_wrap grid-3 gap-30 align-items-center">
					<ul className="tf-top-bar_item tf-social-icon d-flex gap-10">
						{/* {contact?.facebook ? (
							<li>
								<Link href={contact?.facebook} target="_blank" className="box-icon w_28 round social-facebook bg_line">
									<i className="icon fs-12 icon-fb" />
								</Link>
							</li>
						) : null}
						{contact?.instagram ? (
							<li>
								<Link href={contact?.instagram} target="_blank" className="box-icon w_28 round social-instagram bg_line">
									<i className="icon fs-12 icon-instagram" />
								</Link>
							</li>
						) : null}
						{contact?.telegram ? (
							<li>
								<Link href={contact?.telegram} target="_blank" className="box-icon w_28 round social-telegram bg_line">
									<img width="14" alt="" src="/images/telegram-plane-brands-solid.svg" />
								</Link>
							</li>
						) : null}
						{contact?.tiktok ? (
							<li>
								<Link href={contact?.tiktok} target="_blank" className="box-icon w_28 round social-tiktok bg_line">
									<i className="icon fs-12 icon-tiktok" />
								</Link>
							</li>
						) : null}

						{contact?.youtube ? (
							<li>
								<Link href={contact?.youtube} target="_blank" className="box-icon w_28 round social-pinterest bg_line">
									<i className="icon fs-12 icon-youtube" />
								</Link>
							</li>
						) : null} */}
					</ul>
					<div className="text-center overflow-hidden" style={{minHeight: '22px'}}>
						{announcement?.length > 0 ? (
							<Swiper
								dir="ltr"
								className="swiper tf-sw-top_bar"
								slidesPerView={1}
								modules={[Autoplay]}
								speed={1000}
								autoplay={{
									delay: 2000,
								}}
								loop
							>
								{announcement.map((el, index) => (
									<SwiperSlide className="swiper-slide" key={index}>
										<p className="top-bar-text fw-5" dangerouslySetInnerHTML={{ __html: el.textAnnounce }}></p>
									</SwiperSlide>
								))}
							</Swiper>
						) : null}
					</div>
					<div className="top-bar-language tf-cur justify-content-end">
						{/* <div className="tf-languages">
							<button type="button" className={selected === "KHM" ? "btn-flag active" : "btn-flag"} onClick={() => toggleLanguage("KHM")}>
								<img src="/images/country/kh.svg" alt="" />
							</button>
							<button type="button" className={selected === "ENG" ? "btn-flag active" : "btn-flag"} onClick={() => toggleLanguage("ENG")}>
								<img src="/images/country/us.svg" alt="" />
							</button>
						</div> */}
					</div>
				</div>
			</div>
		</div>
	);
}
