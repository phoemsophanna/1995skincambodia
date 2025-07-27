import Homepage from "@/components/home/Homepage";
import { api } from "@/utlis/config";

export default function Home() {
	return <Homepage />;
}

export async function generateMetadata({ params, searchParams }, parent) {

	return {
		title: "Welcome to AMORE Beauty Shop",
		description: "BEAUTY BEGINS HERE-DISCOVER, CREATES, GLOW",
		keywords: ["Amore Beauty", "makeup", "cosmetics", "ecommerce", "matte lipstick", "liquid lipstick", "berry lipstick", "long lasting lipstick"],
		siteName: "Amore Beauty",
		url: api.APP_URL,
		authors: [{ name: "Camgotech", url: "https://camgotech.com" }],
		openGraph: {
			images: ['images/logo/logo.png'],
		},
	};
}
