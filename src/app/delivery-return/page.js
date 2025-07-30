import DeliveryReturn from "@/components/othersPages/DeliveryReturn";
import { api } from "@/utlis/config";

const DeliveryReturnPage = () => {
	return <DeliveryReturn />;
};

export default DeliveryReturnPage;

export async function generateMetadata({ params, searchParams }, parent) {
	return {
		title: "DELIVERY RETURN | HAILEY CAMBODIA",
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
