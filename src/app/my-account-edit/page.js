import AccountEdit from "@/components/dashboard/AccountEdit";
import DashboardNav from "@/components/dashboard/DashboardNav";
import Layout from "@/components/layout/Layout";
import LangText from "@/util/LangText";
import React from "react";

const MyAccountEdit = () => {
	return <Layout>
        <div className="tf-page-title">
        <div className="container-full">
          <div className="heading text-center"><LangText text={"My Account Edit"} /></div>
        </div>
      </div>
      <section className="flat-spacing-11">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 mb-md-5 mb-0">
              <DashboardNav />
            </div>
            <div className="col-lg-12 mt-4 mt-md-0">
              <AccountEdit />
            </div>
          </div>
        </div>
      </section>
    </Layout>;
};

export default MyAccountEdit;
