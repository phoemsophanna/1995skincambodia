"use client";
import { fetchCategoryData, switchLang } from "@/features/masterSlice";
import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
const languageOptions = [
	{ id: "ENG", label: "ENGLISH", thumbnail: "/images/country/us.svg" },
	{ id: "KHM", label: "KHMER", thumbnail: "/images/country/kh.svg" },
];

export default function LanguageSelect({ parentClassName = "image-select center style-default type-languages", topStart = false }) {
	const dispatch = useDispatch();
	const { lang } = useSelector((state) => state.master);
	const { i18n } = useTranslation();
	const [selected, setSelected] = useState(null);
	const [isDDOpen, setIsDDOpen] = useState(false);
	const languageSelect = useRef();

	const toggleLanguage = (language) => {
		dispatch(switchLang(language));
		dispatch(fetchCategoryData(language));
		i18n.changeLanguage(language);
	};

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (languageSelect.current && !languageSelect.current.contains(event.target)) {
				setIsDDOpen(false); // Close the dropdown if click is outside
			}
		};
		// Add the event listener when the component mounts
		document.addEventListener("click", handleClickOutside);

		// Cleanup the event listener when the component unmounts
		return () => {
			document.removeEventListener("click", handleClickOutside);
		};
	}, []);

	useEffect(() => {
		if (lang) {
			setSelected(languageOptions.find((langOpt) =>langOpt.id === lang ));
		} else {
			setSelected(languageOptions[0]);
		}
		
	}, [languageOptions, lang]);	

	return (
		<>
			<div className={`dropdown bootstrap-select ${parentClassName}  dropup `} onClick={() => setIsDDOpen((pre) => !pre)} ref={languageSelect}>
				<select className="image-select center style-default type-languages" tabIndex="null">
					{languageOptions.map((option, i) => (
						<option key={i} value={option.id}>
							{option.label}
						</option>
					))}
				</select>
				<button type="button" tabIndex={-1} className={`btn dropdown-toggle btn-light  ${isDDOpen ? "show" : ""} `}>
					<div className="filter-option">
						<div className="filter-option-inner">
							<div className="filter-option-inner-inner">
								<img src={selected?.thumbnail} width="640" height="480" alt="image" />
								{selected?.label}
							</div>
						</div>
					</div>
				</button>
				<div
					className={`dropdown-menu ${isDDOpen ? "show" : ""} `}
					style={{
						maxHeight: "899.688px",
						overflow: "hidden",
						minHeight: 142,
						position: "absolute",
						inset: "auto auto 0px 0px",
						margin: 0,
						transform: `translate(0px, ${topStart ? 22 : -20}px)`,
					}}
					data-popper-placement={`${!topStart ? "top" : "bottom"}-start`}
				>
					<div
						className="inner show"
						style={{
							maxHeight: "869.688px",
							overflowY: "auto",
							minHeight: 112,
						}}
					>
						<ul className="dropdown-menu inner show" role="presentation" style={{ marginTop: 0, marginBottom: 0 }}>
							{languageOptions.map((elm, i) => (
								<li key={i} onClick={() => toggleLanguage(elm.id)} className={`selected ${selected == elm ? "active" : ""}`}>
									<a className={`dropdown-item ${selected == elm ? "active selected" : ""}`}>
										<span className="text">
											<img src={elm.thumbnail} width="640" height="480" alt="image" />
											{elm.label}
										</span>
									</a>
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</>
	);
}
