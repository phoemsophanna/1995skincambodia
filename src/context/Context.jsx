"use client";
import { allProducts } from "@/data/products";
import { fetchCategoryData, removeRecentOrder } from "@/features/masterSlice";
import { fetchUserDetailData } from "@/features/userSlice";
import { api } from "@/utlis/config";
import { openCartModal } from "@/utlis/openCartModal";
import axios from "axios";
// import { openCart } from "@/utlis/toggleCart";
import React, { useEffect } from "react";
import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
const dataContext = React.createContext();
export const useContextElement = () => {
	return useContext(dataContext);
};

export default function Context({ children }) {
	const dispatch = useDispatch();
	const { lang, orderNumber } = useSelector((state) => state.master);
	const { token, user } = useSelector((state) => state.user);
	const [cartProducts, setCartProducts] = useState([]);
	const [wishList, setWishList] = useState([]);
	const [compareItem, setCompareItem] = useState([1, 2, 3]);
	const [quickViewItem, setQuickViewItem] = useState(allProducts[0]);
	const [quickAddItem, setQuickAddItem] = useState(1);
	const [totalPrice, setTotalPrice] = useState(0);
	const [selectedCurrency, setSelectedCurrency] = useState(null);

	useEffect(() => {
		if (token) {
			dispatch(fetchUserDetailData());
		}
	}, [token]);

	useEffect(() => {
		const subtotal = cartProducts?.reduce((accumulator, product) => {
			let price = product.price;
			if (product.discount > 0) {
				price = product.price - product.discount;
			}
			if (product.countDown) {
				price = price - Number(product.countDown.discount);
			}
			return accumulator + product.quantity * price;
		}, 0);
		setTotalPrice(subtotal);
	}, [cartProducts]);

	const checkIsOrderApproved = async (orderNumber) => {
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/check-order/${orderNumber}`,
			})
			.then((res) => {
				if (res.data.isApprove) {
					setCartProducts([]);
					dispatch(removeRecentOrder());
				}
			})
			.catch((err) => {
				console.error("Error:", err);
			});
	};

	useEffect(() => {
		if (orderNumber && orderNumber != "") {
			checkIsOrderApproved(orderNumber);
		}
	}, [orderNumber]);

	const addProductToCart = async (id, qty, color) => {
		if (!cartProducts.filter((elm) => elm.id == id && elm.color == color)[0]) {
			await axios
				.request({
					method: "get",
					maxBodyLength: Infinity,
					url: `${api.BASE_URL}/product-detail-cart/${id}`,
					headers: {
						"Content-Type": "application/json",
						"Accept-Language": lang,
					},
				})
				.then((res) => {
					const product = res.data.data;
					// Check Price
					if (color && color.price > 0) {
						product.price = color.price;
					}
					// Add Product Cart
					const item = {
						...product,
						productQty: color ? color.quantity : product.quantity,
						quantity: qty ? qty : 1,
						color: color,
						productSet: []
					};
					setCartProducts((pre) => [...pre, item]);
					openCartModal();
				})
				.catch((err) => {
					console.error("Error:", err);
				});
			removeFromWishlist(id);
		} else {
			openCartModal();
			toast.error("Product already added");
		}
	};

	const addProductSetsToCart = async (id, qty, productSet) => {
		
		if (!cartProducts.filter((elm) => elm.id == id && JSON.stringify(elm.productSet) === JSON.stringify(productSet))[0]) {
			await axios
				.request({
					method: "get",
					maxBodyLength: Infinity,
					url: `${api.BASE_URL}/product-detail-cart/${id}`,
					headers: {
						"Content-Type": "application/json",
						"Accept-Language": lang,
					},
				})
				.then((res) => {
					const product = res.data.data;
					// Add Product Cart
					const item = {
						...product,
						productQty: product.quantity,
						quantity: qty ? qty : 1,
						color: null,
						productSet: productSet
					};
					setCartProducts((pre) => [...pre, item]);
					openCartModal();
				})
				.catch((err) => {
					console.error("Error:", err);
				});
			removeFromWishlist(id);
		} else {
			openCartModal();
			toast.error("Product set already added");
		}
	};

	const isAddedToCartProducts = (id) => {
		if (cartProducts?.filter((elm) => elm.id == id)[0]) {
			return true;
		}
		return false;
	};

	const updateQuantity = (id, qty) => {
		if (isAddedToCartProducts(id)) {
			let item = cartProducts.filter((elm) => elm.id == id)[0];
			let items = [...cartProducts];
			const itemIndex = items.indexOf(item);

			item.quantity = qty / 1;
			items[itemIndex] = item;
			setCartProducts(items);

			openCartModal();
		} else {
			addProductToCart(id, qty);
		}
	};
	const addToWishlist = (id) => {
		if (!wishList.includes(id)) {
			setWishList((pre) => [...pre, id]);
		} else {
			setWishList((pre) => [...pre].filter((elm) => elm != id));
		}
	};
	const removeFromWishlist = (id) => {
		if (wishList.includes(id)) {
			setWishList((pre) => [...pre.filter((elm) => elm != id)]);
		}
	};
	const addToCompareItem = (id) => {
		if (!compareItem.includes(id)) {
			setCompareItem((pre) => [...pre, id]);
		}
	};
	const removeFromCompareItem = (id) => {
		if (compareItem.includes(id)) {
			setCompareItem((pre) => [...pre.filter((elm) => elm != id)]);
		}
	};
	const isAddedtoWishlist = (id) => {
		if (wishList.includes(id)) {
			return true;
		}
		return false;
	};
	const isAddedtoCompareItem = (id) => {
		if (compareItem.includes(id)) {
			return true;
		}
		return false;
	};
	useEffect(() => {
		const items = JSON.parse(localStorage.getItem("cartList"));
		if (items?.length) {
			setCartProducts(items);
		}
	}, []);

	useEffect(() => {
		localStorage.setItem("cartList", JSON.stringify(cartProducts));
	}, [cartProducts]);
	useEffect(() => {
		const items = JSON.parse(localStorage.getItem("wishlist"));
		if (items?.length) {
			setWishList(items);
		}
	}, []);

	useEffect(() => {
		localStorage.setItem("wishlist", JSON.stringify(wishList));
	}, [wishList]);

	useEffect(() => {
		dispatch(fetchCategoryData(lang));
	}, [lang]);

	const contextElement = {
		cartProducts,
		setCartProducts,
		totalPrice,
		addProductToCart,
		addProductSetsToCart,
		isAddedToCartProducts,
		removeFromWishlist,
		addToWishlist,
		isAddedtoWishlist,
		quickViewItem,
		wishList,
		setQuickViewItem,
		quickAddItem,
		setQuickAddItem,
		addToCompareItem,
		isAddedtoCompareItem,
		removeFromCompareItem,
		compareItem,
		setCompareItem,
		updateQuantity,
		user,
		selectedCurrency,
		setSelectedCurrency,
	};
	return <dataContext.Provider value={contextElement}>{children}</dataContext.Provider>;
}
