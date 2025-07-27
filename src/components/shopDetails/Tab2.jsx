"use client";
import { api } from "@/utlis/config";
import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function Tab2({ desc, howToUse, shipping, termCondition }) {
  const [activeTab, setActiveTab] = useState(-1);
  const [returnPolicy, setReturnPolicy] = useState(null);
	const { lang } = useSelector((state) => state.master);

	const fetchData = async () => {
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/delivery-information-page`,
				headers: {
					"Content-Type": "application/json",
					"Accept-Language": lang,
				},
			})
			.then((res) => {
				setReturnPolicy(res.data.data);
			})
			.catch((err) => {
				console.error("Error:", err);
			});
	};

	useEffect(() => {
		fetchData();
	}, [lang]);
  return (
    <section className="flat-spacing-1 pt_0">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="flat-accordion has-btns toggle-description-tab">
              <div
                className={`flat-toggle style-2 ${
                  activeTab == 1 ? "active" : ""
                }`}
              >
                <div
                  onClick={() => setActiveTab((pre) => (pre == 1 ? -1 : 1))}
                  className={`toggle-title ${activeTab == 1 ? "active" : ""}`}
                >
                  Description
                </div>
                <div
                  className={`toggle-content ${activeTab == 1 ? "active" : ""}`}
                  style={{ display: "block" }}
                >
                  <div className="" dangerouslySetInnerHTML={{ __html: desc }}></div>
                </div>
              </div>
              <div
                className={`flat-toggle style-2 ${
                  activeTab == 2 ? "active" : ""
                }`}
              >
                <div
                  onClick={() => setActiveTab((pre) => (pre == 2 ? -1 : 2))}
                  className={`toggle-title ${activeTab == 2 ? "active" : ""}`}
                >
                  Additional Information
                </div>
                <div
                  className={`toggle-content ${activeTab == 2 ? "active" : ""}`}
                  style={{ display: "block" }}
                >
                  <div dangerouslySetInnerHTML={{ __html: howToUse }}></div>
                </div>
              </div>
              <div
                className={`flat-toggle style-2 ${
                  activeTab == 3 ? "active" : ""
                }`}
              >
                <div
                  onClick={() => setActiveTab((pre) => (pre == 3 ? -1 : 3))}
                  className={`toggle-title ${activeTab == 3 ? "active" : ""}`}
                >
                  Return Policies
                </div>
                <div
                  className={`toggle-content ${activeTab == 3 ? "active" : ""}`}
                  style={{ display: "block" }}
                >
                  <div dangerouslySetInnerHTML={{ __html: termCondition ? termCondition : returnPolicy?.description }}></div>
                </div>
              </div>
              <div
                className={`flat-toggle style-2 ${
                  activeTab == 4 ? "active" : ""
                }`}
              >
                <div
                  onClick={() => setActiveTab((pre) => (pre == 4 ? -1 : 4))}
                  className={`toggle-title ${activeTab == 4 ? "active" : ""}`}
                >
                  Shipping
                </div>
                <div
                  className={`toggle-content ${activeTab == 4 ? "active" : ""}`}
                  style={{ display: "block" }}
                >
                  <div className="tf-page-privacy-policy" dangerouslySetInnerHTML={{ __html: shipping ? shipping : "" }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
