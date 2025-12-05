"use client";
import LangText from "@/util/LangText";
import { useRef, useState } from "react";

export default function Tab2({ desc, additionalInformation, howToUse, returnPolicies, shipping }) {
	const [activeTab, setActiveTab] = useState(0);
	const howToUseRef = useRef();

	return (
		<section className="flat-spacing-1 pt_0 pb_0">
			<div className="row" ref={howToUseRef}>
				<div className="col-12">
					<div className="flat-accordion has-btns toggle-description-tab">
						{desc ? (
							<div className={`flat-toggle style-2 ${activeTab == 1 ? "active" : ""}`}>
								<div
									onClick={() => {
										setActiveTab((pre) => (pre == 1 ? -1 : 1));
										howToUseRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
									}}
									className={`toggle-title bg_fff8f4 ${activeTab == 1 ? "active" : ""}`}
								>
									<LangText text={"Description"} />
								</div>
								<div className={`toggle-content ${activeTab == 1 ? "active" : ""}`} style={{ display: "block" }}>
									<div className="" dangerouslySetInnerHTML={{ __html: desc }}></div>
								</div>
							</div>
						) : null}
						{additionalInformation ? (
							<div className={`flat-toggle style-2 ${activeTab == 2 ? "active" : ""}`}>
								<div
									onClick={() => {
										setActiveTab((pre) => (pre == 2 ? -1 : 2));
										howToUseRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
									}}
									className={`toggle-title bg_fff8f4 ${activeTab == 2 ? "active" : ""}`}
								>
									<LangText text={"Additional Information"} />
								</div>
								<div className={`toggle-content ${activeTab == 2 ? "active" : ""}`} style={{ display: "block" }}>
									<div dangerouslySetInnerHTML={{ __html: additionalInformation }}></div>
								</div>
							</div>
						) : null}
						{howToUse ? (
							<div className={`flat-toggle style-2 ${activeTab == 3 ? "active" : ""}`}>
								<div
									onClick={() => {
										setActiveTab((pre) => (pre == 3 ? -1 : 3));
										howToUseRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
									}}
									className={`toggle-title bg_fff8f4 ${activeTab == 3 ? "active" : ""}`}
								>
									<LangText text={"How To Use"} />
								</div>
								<div className={`toggle-content ${activeTab == 3 ? "active" : ""}`} style={{ display: "block" }}>
									<div dangerouslySetInnerHTML={{ __html: howToUse }}></div>
								</div>
							</div>
						) : null}
						{returnPolicies ? (
							<div className={`flat-toggle style-2 ${activeTab == 4 ? "active" : ""}`}>
								<div
									onClick={() => {
										setActiveTab((pre) => (pre == 4 ? -1 : 4));
										howToUseRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
									}}
									className={`toggle-title bg_fff8f4 ${activeTab == 4 ? "active" : ""}`}
								>
									<LangText text={"Return Policy"} />
								</div>
								<div className={`toggle-content ${activeTab == 4 ? "active" : ""}`} style={{ display: "block" }}>
									<div dangerouslySetInnerHTML={{ __html: returnPolicies }}></div>
								</div>
							</div>
						) : null}
						{shipping ? (
							<div className={`flat-toggle style-2 ${activeTab == 5 ? "active" : ""}`}>
								<div
									onClick={() => {
										setActiveTab((pre) => (pre == 5 ? -1 : 5));
										howToUseRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
									}}
									className={`toggle-title bg_fff8f4 ${activeTab == 5 ? "active" : ""}`}
								>
									<LangText text={"Shipping"} />
								</div>
								<div className={`toggle-content ${activeTab == 5 ? "active" : ""}`} style={{ display: "block" }}>
									<div className="tf-page-privacy-policy" dangerouslySetInnerHTML={{ __html: shipping }}></div>
								</div>
							</div>
						) : null}
					</div>
				</div>
			</div>
		</section>
	);
}
