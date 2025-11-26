import Faq from "@/components/othersPages/Faq";
import { api } from "@/utlis/config";

const FaqPage = () => {
	return <Faq />;
};

export default FaqPage;

export async function generateMetadata({ params, searchParams }, parent) {
	return {
		title: "FAQ's | 1995SKIN CAMBODIA",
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
