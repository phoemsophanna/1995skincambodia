"use client";
import { api } from "@/utlis/config";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import Cookies from "js-cookie";

const initialState = {
	categories: [],
	paymentMethods: [],
	provinces: [],
	banners: null,
	contact: null,
	lang: typeof window !== "undefined" ? localStorage.getItem("LANG") : "KHM",
	maxPrice: 0,
	freeDeliveryCharge: {
		from: 30.0,
		to: 0.0,
	},
	promotion: null,
	promotions: [],
	advertisement: [],
	// isRegisterAd: typeof window !== "undefined" ? JSON.parse(localStorage.getItem("REGISTER_AD")) : false,
	isRegisterAd: false,
	afterLoginRegister: null,
	paymentNote: null,
	deliveryNote: null,
	deliveryNoteZero: null,
	deliveryInformation: null,
	textViewCart: null,
	textLoginViewCart: null,
	announcement: [],
	exchange: 0.0,
	orderNumber: typeof window !== "undefined" ? localStorage.getItem("ORDER_NUMBER") : "",
};

export const fetchCategoryData = createAsyncThunk("master/fetchCategoryData", async (lang) => {
	let responseData = [];
	const token = Cookies.get("USER_TOKEN");
	let header = {
		"Content-Type": "application/json",
		"Accept-Language": lang,
	};
	if (token) {
		header = {
			"Content-Type": "application/json",
			"Accept-Language": lang,
			Authorization: `Bearer ${token}`,
		};
	}

	await axios
		.request({
			method: "get",
			maxBodyLength: Infinity,
			url: `${api.BASE_URL}/master`,
			headers: header,
		})
		.then((res) => {
			responseData = res.data.data;
		})
		.catch((err) => {
			console.error("Error:", err);
		});
	return responseData;
});

export const masterSlice = createSlice({
	name: "master",
	initialState,
	reducers: {
		switchLang: (state, { payload }) => {
			state.lang = payload;
			localStorage.setItem("LANG", payload);
		},
		registerAd: (state, { payload }) => {
			state.isRegisterAd = true;
			// localStorage.setItem("REGISTER_AD", true);
		},
		setAfterLoginRegister: (state, { payload }) => {
			state.afterLoginRegister = payload;
		},
		addRecentOrder: (state, { payload }) => {
			state.orderNumber = payload;
			localStorage.setItem("ORDER_NUMBER", payload);
		},
		removeRecentOrder: (state) => {
			state.orderNumber = "";
			localStorage.removeItem("ORDER_NUMBER");
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchCategoryData.pending, (state) => {
				state.categories = [];
				state.paymentMethods = [];
				state.provinces = [];
				state.banners = null;
				state.contact = null;
				state.maxPrice = 0;
				state.exchange = 0.0;
				state.promotion = null;
				state.paymentNote = null;
				state.deliveryNote = null;
				state.deliveryNoteZero = null;
				state.deliveryInformation = null;
				state.textViewCart = null;
				state.textLoginViewCart = null;
				state.announcement = [];
				state.promotions = [];
				state.advertisement = [];
				state.freeDeliveryCharge = {
					from: 0.0,
					to: 0.0,
				};
			})
			.addCase(fetchCategoryData.fulfilled, (state, action) => {
				state.categories = action.payload.categories;
				state.paymentMethods = action.payload.paymentMethods;
				state.provinces = action.payload.provinces;
				state.banners = action.payload.banners;
				state.contact = action.payload.contact;
				state.maxPrice = action.payload.maxPrice;
				state.exchange = parseInt(action.payload.exchangeRate);
				state.promotion = action.payload.promotion;
				state.paymentNote = action.payload.paymentNote;
				state.deliveryNote = action.payload.deliveryNote;
				state.deliveryNoteZero = action.payload.deliveryNoteZero;
				state.deliveryInformation = action.payload.deliveryInformation;
				state.textViewCart = action.payload.textViewCart;
				state.textLoginViewCart = action.payload.textLoginViewCart;
				state.promotions = action.payload.promotionPlans;
				state.advertisement = action.payload.advertisement;
				state.announcement = action.payload.announcement;
				state.freeDeliveryCharge = {
					from: action.payload.maxDeliveryFree,
					to: 0.0,
				};
			})
			.addCase(fetchCategoryData.rejected, (state, action) => {
				state.categories = [];
				state.paymentMethods = [];
				state.provinces = [];
				state.banners = null;
				state.contact = null;
				state.maxPrice = 0;
				state.exchange = 0;
				state.promotion = null;
				state.paymentNote = null;
				state.deliveryNote = null;
				state.deliveryNoteZero = null;
				state.deliveryInformation = null;
				state.textViewCart = null;
				state.textLoginViewCart = null;
				state.promotions = [];
				state.advertisement = [];
				state.announcement = [];
				state.freeDeliveryCharge = {
					from: 0.0,
					to: 0.0,
				};
			});
	},
});

export const { switchLang, getCategories, registerAd, setAfterLoginRegister, addRecentOrder, removeRecentOrder } = masterSlice.actions;
export default masterSlice.reducer;
