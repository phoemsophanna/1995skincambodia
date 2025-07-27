"use client";
import { removeToken } from "@/features/userSlice";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import dynamic from "next/dynamic";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

export default function DashboardNav() {
	const pathname = usePathname();
	const dispatch = useDispatch();
	const router = useRouter();
	const logout = () => {
		dispatch(removeToken());
		router.push("/");
		toast.success("Logout successfully.");
	};
	return (
		<ul className="my-account-nav">
			{[
				{ href: "/my-account", label: <LangText text="Dashboard" /> },
				{ href: "/my-account-orders", label: <LangText text="Orders" /> },
				{ href: "/my-account-edit", label: <LangText text="Account Details" /> },
				{ href: "/my-account-wishlist", label: <LangText text="Wishlist" /> },
			].map((link, index) => (
				<li key={index}>
					<Link href={link.href} className={`my-account-nav-item ${pathname == link.href ? "active" : ""}`}>
						{link.label}
					</Link>
				</li>
			))}
			<li>
				<button onClick={() => logout()} className="my-account-nav-item" style={{ background: "transparent" }}>
					<LangText text="Logout" />
				</button>
			</li>
		</ul>
	);
}
