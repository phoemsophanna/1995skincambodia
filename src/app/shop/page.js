import ShopList from "@/components/shop/ShopList";
import { Suspense } from "react";

export const metadata = {
	title: "Shop | AMORE Beauty",
	description: "AMORE Beauty",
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
