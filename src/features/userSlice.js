import { api } from "@/utlis/config";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import Cookies from "js-cookie";

const initialState = {
	user: null,
	token: Cookies.get("USER_TOKEN") || "",
};

export const fetchUserDetailData = createAsyncThunk("master/fetchUserDetailData", async () => {
	let responseData = null;
	const token = Cookies.get("USER_TOKEN");
	if (token) {
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/user/info`,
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
				Cookies.set("USER_TOKEN", "");
			});
	}
	return responseData;
});

export const userSlice = createSlice({
	name: "user",
	initialState,
	reducers: {
		setToken: (state, { payload }) => {
			state.token = payload;
			const expirationDate = new Date();
			expirationDate.setDate(expirationDate.getDate() + 30);
			Cookies.set("USER_TOKEN", payload, { expires: expirationDate, secure: true, sameSite: 'Strict' });
			// Cookies.set("USER_TOKEN", payload, { expires: expirationDate, sameSite: 'Strict' });
		},
		removeToken: (state, { payload }) => {
			state.token = "";
			state.user = null;
			Cookies.remove("USER_TOKEN");
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchUserDetailData.pending, (state) => {
				state.user = null;
			})
			.addCase(fetchUserDetailData.fulfilled, (state, action) => {
				state.user = action.payload;
			})
			.addCase(fetchUserDetailData.rejected, (state, action) => {
				state.user = null;
			});
	},
});

export const { setToken, removeToken } = userSlice.actions;
export default userSlice.reducer;
