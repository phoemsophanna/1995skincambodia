"use client";
import { useContextElement } from "@/context/Context";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";

export default function CurrencySelect({ topStart = false, light = false }) {
	const { selectedCurrency, setSelectedCurrency } = useContextElement();
	const [isDDOpen, setIsDDOpen] = useState(false);
	const { exchange } = useSelector((state) => state.master);
	const languageSelect = useRef();
	const [optionsData, setOptionsData] = useState([]);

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
		setOptionsData([
			{
				value: "us",
				thumbnail: "/images/country/us.svg",
				text: "USD $",
				exchangeRate: 1,
				selected: true,
			},
			{
				value: "kh",
				thumbnail: "/images/country/kh.svg",
				text: "KHR ៛",
				exchangeRate: exchange,
				selected: false,
			},
		]);
	}, [exchange]);

	useEffect(() => {
		const currency = localStorage.getItem("currency");
		if (!currency) {
			if (optionsData.length > 0) {
				localStorage.setItem("currency", JSON.stringify(optionsData[0]));
				setSelectedCurrency(optionsData[0]);
			}
		} else {
			setSelectedCurrency(JSON.parse(currency));
		}
	}, [optionsData]);

	return (
		<div
			ref={languageSelect}
			onClick={() => setIsDDOpen((pre) => !pre)}
			className={`dropdown bootstrap-select image-select center style-default type-currencies ${light ? "color-white" : ""} dropup`}
		>
			<button type="button" tabIndex={-1} className={`btn dropdown-toggle btn-light  ${isDDOpen ? "show" : ""} `} title="USD $ | United States">
				<div className="filter-option">
					<div className="filter-option-inner">
						<div className="filter-option-inner-inner">
							{selectedCurrency && <img src={selectedCurrency?.thumbnail} width="640" height="480" alt="image" />}
							{selectedCurrency && selectedCurrency?.text}
						</div>
					</div>{" "}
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
				<div className="inner show" style={{ maxHeight: "869.688px", overflowY: "auto", minHeight: 112 }}>
					<ul className="dropdown-menu inner show" role="presentation" style={{ marginTop: 0, marginBottom: 0 }}>
						{optionsData.map((elm, i) => (
							<li
								onClick={() => {
									setSelectedCurrency(elm);
									localStorage.setItem("currency", JSON.stringify(elm));
								}}
								key={i}
							>
								<a className={`dropdown-item ${selectedCurrency == elm ? "active selected" : ""}`}>
									<span className="text">
										<img src={elm?.thumbnail} width="640" height="480" alt="image" />
										{elm.text}
									</span>
								</a>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}
