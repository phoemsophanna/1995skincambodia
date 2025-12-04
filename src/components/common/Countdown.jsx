"use client";
import { useEffect, useState } from "react";
import Countdown from "react-countdown";
import { useSelector } from "react-redux";
const Completionist = () => <span>You are good to go!</span>;

// Renderer callback with condition

export default function CountdownComponent({ fullLabel = false, labels, targetDate = "2025-6-07", upperCase = false }) {
	const [showCountdown, setShowCountdown] = useState(false);
	const { lang } = useSelector((state) => state.master);
	useEffect(() => {
		setShowCountdown(true);
	}, []);

	const renderer2 = ({ days, hours, minutes, seconds, completed }) => {
		if (completed) {
			// Render a completed state
			return <Completionist />;
		} else if(targetDate == null) {
			return (
				<div className="countdown__timer">
					<span className="countdown__item">
						<span className="countdown__value countdown__value--0 js-countdown__value--0">{0}</span>
						<span className="countdown__label">{lang == "ENG" ? "Days" : "ថ្ងៃ"}</span>
					</span>
					<span className="countdown__item">
						<span className="countdown__value countdown__value--1 js-countdown__value--1">{0}</span>
						<span className="countdown__label">{lang == "ENG" ? "Hours" : "ម៉ោង"}</span>
					</span>
					<span className="countdown__item">
						<span className="countdown__value countdown__value--2 js-countdown__value--2">{0}</span>
						<span className="countdown__label">{lang == "ENG" ? "Mins" : "នាទី"}</span>
					</span>
					<span className="countdown__item">
						<span className="countdown__value countdown__value--3 js-countdown__value--3">{0}</span>
						<span className="countdown__label">{lang == "ENG" ? "Secs" : "វិនាទី"}</span>
					</span>
				</div>
			);
		} else {
			// Render a countdown
			return (
				<div className="countdown__timer">
					<span className="countdown__item">
						<span className="countdown__value countdown__value--0 js-countdown__value--0">{days}</span>
						<span className="countdown__label">{lang == "ENG" ? "Days" : "ថ្ងៃ"}</span>
					</span>
					<span className="countdown__item">
						<span className="countdown__value countdown__value--1 js-countdown__value--1">{hours}</span>
						<span className="countdown__label">{lang == "ENG" ? "Hours" : "ម៉ោង"}</span>
					</span>
					<span className="countdown__item">
						<span className="countdown__value countdown__value--2 js-countdown__value--2">{minutes}</span>
						<span className="countdown__label">{lang == "ENG" ? "Mins" : "នាទី"}</span>
					</span>
					<span className="countdown__item">
						<span className="countdown__value countdown__value--3 js-countdown__value--3">{seconds}</span>
						<span className="countdown__label">{lang == "ENG" ? "Secs" : "វិនាទី"}</span>
					</span>
				</div>
			);
		}
	};

	const renderer = ({ days, hours, minutes, seconds, completed }) => {
		if (completed) {
			// Render a completed state
			return <Completionist />;
		} else if(targetDate == null) {
			return (
				<div className="countdown__timer" style={{display: "inline-block"}}>
					<span className="countdown__item">
						<span className="countdown__value countdown__value--0 js-countdown__value--0">{0} </span>
						<span className="countdown__label">{labels?.split(",")[0] || `${lang == "ENG" ? "d" : "ថ្ងៃ"} :`}</span>
					</span>
					<span className="countdown__item">
						<span className="countdown__value countdown__value--1 js-countdown__value--1">{0} </span>
						<span className="countdown__label">{labels?.split(",")[1] || `${lang == "ENG" ? "h" : "ម៉៉ោង"} :`}</span>
					</span>
					<span className="countdown__item">
						<span className="countdown__value countdown__value--2 js-countdown__value--2">{0} </span>
						<span className="countdown__label">{labels?.split(",")[2] || `${lang == "ENG" ? "m" : "នាទី"} :`}</span>
					</span>
					<span className="countdown__item">
						<span className="countdown__value countdown__value--3 js-countdown__value--3">{0} </span>
						<span className="countdown__label">{labels?.split(",")[3] || `${lang == "ENG" ? "s" : "វិនាទី"}`}</span>
					</span>
				</div>
			);
		} else {
			// Render a countdown
			return (
				<div className="countdown__timer" style={{display: "inline-block"}}>
					<span className="countdown__item">
						<span className="countdown__value countdown__value--0 js-countdown__value--0">{days} </span>
						<span className="countdown__label">{labels?.split(",")[0] || `${lang == "ENG" ? "d" : "ថ្ងៃ"} :`}</span>
					</span>
					<span className="countdown__item">
						<span className="countdown__value countdown__value--1 js-countdown__value--1">{hours} </span>
						<span className="countdown__label">{labels?.split(",")[1] || `${lang == "ENG" ? "h" : "ម៉៉ោង"} :`}</span>
					</span>
					<span className="countdown__item">
						<span className="countdown__value countdown__value--2 js-countdown__value--2">{minutes} </span>
						<span className="countdown__label">{labels?.split(",")[2] || `${lang == "ENG" ? "m" : "នាទី"} :`}</span>
					</span>
					<span className="countdown__item">
						<span className="countdown__value countdown__value--3 js-countdown__value--3">{seconds} </span>
						<span className="countdown__label">{labels?.split(",")[3] || `${lang == "ENG" ? "s" : "វិនាទី"}`}</span>
					</span>
				</div>
			);
		}
	};
	const renderer3 = ({ days, hours, minutes, seconds, completed }) => {
		if (completed) {
			// Render a completed state
			return <Completionist />;
		} else {
			// Render a countdown
			return (
				<div className="countdown__timer">
					<span className="countdown__item">
						<span className="countdown__value countdown__value--0 js-countdown__value--0">{days}</span>
						<span className="countdown__label">{labels?.split(",")[0] || "D"}</span>
					</span>
					<span className="countdown__item">
						<span className="countdown__value countdown__value--1 js-countdown__value--1">{hours}</span>
						<span className="countdown__label">{labels?.split(",")[1] || "H"}</span>
					</span>
					<span className="countdown__item">
						<span className="countdown__value countdown__value--2 js-countdown__value--2">{minutes}</span>
						<span className="countdown__label">{labels?.split(",")[2] || "M"}</span>
					</span>
					<span className="countdown__item">
						<span className="countdown__value countdown__value--3 js-countdown__value--3">{seconds}</span>
						<span className="countdown__label">{labels?.split(",")[3] || "S"}</span>
					</span>
				</div>
			);
		}
	};

	return (
		<>
			{typeof window !== "undefined"
				? showCountdown && (
						<Countdown
							date={new Date(targetDate ? targetDate : new Date().setDate(new Date().getDate() + Math.floor(Math.random() * 100)))}
							renderer={fullLabel ? renderer2 : upperCase ? renderer3 : renderer}
						/>
				  )
				: null}
		</>
	);
}
