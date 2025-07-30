import ShopList from "@/components/shop/ShopList";
import { Suspense } from "react";

export const metadata = {
	title: "SHOP | HAILEY CAMBODIA",
	description: "HAILEY CAMBODIA",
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
