"use client";
import { useContextElement } from "@/context/Context";
import Link from "next/link";
import React from "react";
import dynamic from "next/dynamic";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

export default function MyAccount() {
	const { user } = useContextElement();
	return (
		<div className="my-account-content account-dashboard">
			<div className="mb_60">
				<h5 className="fw-5 mb_20">
					<LangText text="Hello" /> {user?.name},
				</h5>
				<p>
					<LangText text="From your account dashboard you can view your" />{" "}
					<Link className="text_primary" href={`/my-account-orders`}>
						<LangText text="recent orders" />
					</Link>
					, <LangText text="manage your" />{" "}
					<Link className="text_primary" href={`/my-account-edit`}>
						<LangText text="shipping and billing addresses" />
					</Link>
					, <LangText text="and" />{" "}
					<Link className="text_primary" href={`/my-account-edit`}>
						<LangText text="edit your password and account details" />
					</Link>
					.
				</p>
			</div>
		</div>
	);
}
