import { api } from "@/utlis/config";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import Cookies from "js-cookie";
import toast from "react-hot-toast";

const initialState = {
	cart: [],
	coupon: null,
};

export const reloadCart = createAsyncThunk("master/reloadCart", async () => {
	let responseData = [];
	const token = Cookies.get("USER_TOKEN");
	if (token) {
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/order/list-cart`,
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
			})
			.then((res) => {
				responseData = res.data.data;
			})
			.catch((err) => {
				console.error("Error:", err);
			});
	}
	return responseData;
});

export const shopSlice = createSlice({
	name: "shop",
	initialState,
	reducers: {
		addCart: (state, { payload }) => {
			const isCartExist = state.cart.some(
				(item) => item.id === payload.product.id && item.colorId === payload.colorId && item.sizeId === payload.sizeId
			);
			if (!isCartExist) {
				state.cart.push({
					...payload.product,
					qty: payload?.qty ? payload.qty : 1,
					colorId: payload?.colorId ? payload.colorId : null,
					sizeId: payload?.sizeId ? payload.sizeId : null,
					color: payload?.color ? payload.color : null,
					size: payload?.size ? payload.size : null,
				});
				toast.success("This item added to cart.");
			} else {
				state.cart = state.cart.filter((item) => {
					if (item.id === payload.product.id && item.colorId === payload.colorId && item.sizeId === payload.sizeId) {
						item.qty = parseInt(item.qty) + parseInt(payload.qty ? payload.qty : 1);
					}
					return item;
				});
				toast.success("This item added to cart.");
			}
			localStorage.setItem("local-cart", JSON.stringify(state.cart));
		},
		deleteCart: (state, { payload }) => {
			state.cart = state.cart.filter((item) => `${item?.id}_${item?.sizeId}_${item?.colorId}` !== payload);
			localStorage.setItem("local-cart", JSON.stringify(state.cart));
			toast.success(`Your cart has been deleted.`);
		},
		clearCart: (state, { payload }) => {
			state.cart = [];
			state.coupon = null;
			localStorage.removeItem("local-cart");
			localStorage.removeItem("local-coupon");
		},
		addQty: (state, { payload }) => {
			state.cart = state.cart.filter((item) => {
				if (item.id === payload.id && item.colorId === payload.colorId && item.sizeId === payload.sizeId) {
					item.qty = payload.qty;
				}
				return item;
			});
			localStorage.setItem("local-cart", JSON.stringify(state.cart));
		},
		addCoupon: (state, { payload }) => {
			state.coupon = payload;
			localStorage.setItem("local-coupon", JSON.stringify(state.coupon));
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(reloadCart.pending, (state) => {
				state.cart = [...state.cart];
			})
			.addCase(reloadCart.fulfilled, (state, action) => {
				const coupon = JSON.parse(localStorage.getItem("local-coupon"));
				if (coupon) {
					state.coupon = coupon;
				}
				state.cart = action.payload;
			})
			.addCase(reloadCart.rejected, (state, action) => {
				state.cart = [];
			});
	},
});

export const { addCart, deleteCart, addQty, addCoupon, clearCart } = shopSlice.actions;
export default shopSlice.reducer;
