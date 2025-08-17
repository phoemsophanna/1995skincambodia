"use client";
import { useState } from "react";

export default function Tab2({ desc, howToUse, returnPolicies, shipping }) {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <section className="flat-spacing-1 pt_0">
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
                <div dangerouslySetInnerHTML={{ __html: returnPolicies }}></div>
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
                <div className="tf-page-privacy-policy" dangerouslySetInnerHTML={{ __html: shipping }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
