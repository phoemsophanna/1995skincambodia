import ShopList from "@/components/shop/ShopList";
import { Suspense } from "react";

export const metadata = {
	title: "SHOP | 1995SKIN CAMBODIA",
	description: "BEAUTY BEGINS HERE-DISCOVER, CREATES, GLOW",
};

function SearchBarFallback() {
  return <></>
}

const ShopPage = () => {
	return (
		<Suspense fallback={<SearchBarFallback />}>
			<ShopList />
		</Suspense>
	);
};

export default ShopPage;
