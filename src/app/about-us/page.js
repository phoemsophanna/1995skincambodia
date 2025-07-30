import AboutUs from "@/components/othersPages/AboutUs";
import { api } from "@/utlis/config";

const AboutPage = () => {
	return <AboutUs />;
};

export default AboutPage;

export async function generateMetadata({ params, searchParams }, parent) {
	return {
		title: "ABOUT US | HAILEY CAMBODIA",
		description: "BEAUTY BEGINS HERE-DISCOVER, CREATES, GLOW",
		keywords: ["Hailey Cambodia", "makeup", "cosmetics", "ecommerce", "matte lipstick", "liquid lipstick", "berry lipstick", "long lasting lipstick"],
		siteName: "Hailey Cambodia",
		url: api.APP_URL,
		authors: [{ name: "Camgotech", url: "https://camgotech.com" }],
		openGraph: {
			images: ['images/logo/logo.png'],
		},
	};
}
