import AboutUs from "@/components/othersPages/AboutUs";
import { api } from "@/utlis/config";

const AboutPage = () => {
	return <AboutUs />;
};

export default AboutPage;

export async function generateMetadata({ params, searchParams }, parent) {
	return {
		title: "ABOUT US | 1995SKIN CAMBODIA",
		description: "BEAUTY BEGINS HERE-DISCOVER, CREATES, GLOW",
		keywords: ["1995Skin Cambodia", "makeup", "cosmetics", "ecommerce", "matte lipstick", "liquid lipstick", "berry lipstick", "long lasting lipstick"],
		siteName: "1995Skin Cambodia",
		url: api.APP_URL,
		authors: [{ name: "Camgotech", url: "https://camgotech.com" }],
		openGraph: {
			images: ['images/logo/1995-SKin-camboida.png'],
		},
	};
}
