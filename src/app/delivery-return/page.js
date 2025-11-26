import DeliveryReturn from "@/components/othersPages/DeliveryReturn";
import { api } from "@/utlis/config";

const DeliveryReturnPage = () => {
	return <DeliveryReturn />;
};

export default DeliveryReturnPage;

export async function generateMetadata({ params, searchParams }, parent) {
	return {
		title: "DELIVERY RETURN | 1995SKIN CAMBODIA",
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
