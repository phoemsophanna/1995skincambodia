"use client";
import { removeToken } from "@/features/userSlice";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import dynamic from "next/dynamic";
import { useContextElement } from "@/context/Context";
import { api } from "@/utlis/config";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

export default function DashboardNav() {
	const pathname = usePathname();
	const dispatch = useDispatch();
	const router = useRouter();
	const { user } = useContextElement();
	const logout = () => {
		dispatch(removeToken());
		router.push("/");
		toast.success("Logout successfully.");
	};
	return (
		<div className="dashboard-nav">
			<div className="my-account-profile-wrapper">
				<div className="profile-image">
					<img src={user?.image ? `${api.RESOURCE}${user.image}` : "images/dummy.jpeg"} alt="" />
					<Link href={"/my-account-edit"}>
						<span className="icon icon-edit"></span>
					</Link>
					<h1>{user?.name}</h1>
				</div>
			</div>
			<ul className="my-account-nav">
				{[
					{ href: "/my-account", label: <LangText text="Dashboard" />, icon: 'icon-home' },
					{ href: "/my-account-orders", label: <LangText text="Orders" />, icon: 'icon-shopping' },
					{ href: "/my-account-edit", label: <LangText text="Account Details" />, icon: 'icon-user' },
					// { href: "/my-account-wishlist", label: <LangText text="Wishlist" />, icon: 'icon-heart' },
				].map((link, index) => (
					<li key={index}>
						<Link href={link.href} className={`my-account-nav-item ${pathname == link.href ? "active" : ""}`}>
							<span className={`icon ${link.icon} me-3`}></span>
							<span style={{marginBottom: "-2.5px"}}>{link.label}</span>
						</Link>
					</li>
				))}
				<li>
					<button onClick={() => logout()} className="my-account-nav-item">
						<span className="icon icon-logout me-3"></span> <span style={{marginBottom: "-2.5px"}}><LangText text="Logout" /></span>
					</button>
				</li>
			</ul>
		</div>
	);
}
