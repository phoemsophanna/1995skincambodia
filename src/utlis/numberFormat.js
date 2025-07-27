"use client";
export const formatCurrency = (number) => {
    const amount = Math.floor(number);
	const results = new Intl.NumberFormat(undefined, {
		currency: "KHR",
		style: "currency",
	}).format(amount);

	return results.split("KHR")[1].slice(1).split(".")[0];
};
