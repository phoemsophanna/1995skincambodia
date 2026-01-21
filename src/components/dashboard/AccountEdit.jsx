"use client";
import * as Yup from "yup";
import { useContextElement } from "@/context/Context";
import { api } from "@/utlis/config";
import dynamic from "next/dynamic";
import { useFormik } from "formik";
import Cookies from "js-cookie";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import axios from "axios";
import { fetchUserDetailData } from "@/features/userSlice";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

export default function AccountEdit() {
	const { user } = useContextElement();
	const [file, setFile] = useState([]);
	const [isLoading, setLoading] = useState(false);
	const { provinces } = useSelector((state) => state.master);
	const dispatch = useDispatch();
	const userUpdateForm = useFormik({
		enableReinitialize: true,
		initialValues: {
			name: user ? user.name : "",
			firstName: user ? user.firstName : "",
			lastName: user ? user.lastName : "",
			phone: user ? user.phone : "",
			address: user?.address ? user.address : "",
			image: user ? user.image : "",
			location: user ? user.location : "",
			currentPass: "",
			newPass: "",
			confirmPass: "",
		},
		validationSchema: Yup.object().shape({
			currentPass: Yup.string(),
			newPass: Yup.string(),
			confirmPass: Yup.string().oneOf([Yup.ref("newPass"), null], "Passwords must match"),
		}),
		onSubmit: async (values) => {
			console.log(values);
			values.image = file?.length > 0 ? file[0]?.serverId : user ? user.image : "";

			const token = Cookies.get("USER_TOKEN");
			setLoading(true);
			await axios
				.request({
					method: "post",
					maxBodyLength: Infinity,
					url: `${api.BASE_URL}/user/update`,
					headers: {
						"Content-Type": "application/json",
						Authorization: `Bearer ${token}`,
					},
					data: values,
				})
				.then((res) => {
					if (res.data.status === 200) {
						toast.success("Update account successfully!");
						dispatch(fetchUserDetailData());
					} else {
						toast.error(res.data.message);
					}
				})
				.catch((err) => {
					console.error("Error:", err);
					toast.error("Something went wrong!");
				})
				.finally(() => setLoading(false));
		},
	});

	const [savingProfileImg, setSavingProfileImg] = useState(false);
	const changeProfile = async (e) => {
		setSavingProfileImg(true);
		const formData = new FormData();
		formData.append("image", e.currentTarget.files[0]);
		const token = Cookies.get("USER_TOKEN");
		await axios
			.post(`${api.BASE_URL}/user/change-profile`, formData, {
				headers: {
					"Content-Type": "multipart/form-data",
					Authorization: `Bearer ${token}`,
				},
			})
			.then((res) => {
				if (res.data.status === 200) {
					toast.success("Update profile successfully!");
					dispatch(fetchUserDetailData());
				} else {
					toast.error(res.data.message);
				}
			})
			.catch((err) => {
				console.error("Error:", err);
				toast.error("Something went wrong!");
			})
			.finally(() => setSavingProfileImg(false));
	};

	return (
		<div className="row my-account-content account-edit">
			<div className="col-12 mb-3">
				<div className="my-account-profile">
					<input type="file" id="account_profile" onChange={changeProfile} />
					<img src={user?.image ? `${api.RESOURCE}${user.image}` : "images/dummy.jpeg"} alt="" className="preview-image" />
					<label htmlFor="account_profile" className="upload-profile">
						{savingProfileImg ? (
							<span className="upload-btn" style={{ opacity: 1, bottom: "15px" }}>
								<div className="spinner-border spinner-border-sm text-light" role="status">
									<span className="visually-hidden">Loading...</span>
								</div>
								Saving...
							</span>
						) : (
							<span className="upload-btn">Upload Profile</span>
						)}
					</label>
				</div>
			</div>
			<div className="col-12">
				<form
					onSubmit={(e) => {
						e.preventDefault();
						userUpdateForm.handleSubmit();
						return false;
					}}
					className=""
					id="form-password-change"
					action="#"
				>
					<div className="tf-field style-1 mb_15">
						<input
							className="tf-field-input tf-input"
							placeholder=" "
							type="text"
							id="property1"
							name="name"
							onChange={userUpdateForm.handleChange}
							onBlur={userUpdateForm.handleBlur}
							value={userUpdateForm.values.name}
						/>
						<label className="tf-field-label fw-4 text_black-2" htmlFor="property1">
							Full name
						</label>
					</div>
					<div className="tf-field style-1 mb_15">
						<input
							className="tf-field-input tf-input"
							placeholder=" "
							type="text"
							id="property-a"
							name="phone"
							onChange={userUpdateForm.handleChange}
							onBlur={userUpdateForm.handleBlur}
							value={userUpdateForm.values.phone}
						/>
						<label className="tf-field-label fw-4 text_black-2" htmlFor="property-a">
							Phone Number
						</label>
					</div>
					{/* <div className="tf-field style-1 mb_15">
						<input
							className="tf-field-input tf-input"
							placeholder=" "
							type="email"
							id="property3"
							name="phone"
							onChange={userUpdateForm.handleChange}
							onBlur={userUpdateForm.handleBlur}
							value={userUpdateForm.values.email}
						/>
						<label className="tf-field-label fw-4 text_black-2" htmlFor="property3">
							Email
						</label>
					</div> */}
					<div className="tf-field style-1 mb_15">
						<div className="select-custom">
							<select
								className="tf-field-input tf-input w-100"
								id="country"
								name="location"
								onChange={(e) => {
									userUpdateForm.handleChange(e);
									let p = provinces.find((item) => item.province === e.target.value);
									setDeliveryFee(p ? p.deliveryFee : 0.0);
								}}
								onBlur={userUpdateForm.handleBlur}
								value={userUpdateForm.values.location}
							>
								<option value="" disabled>
									{" "}
									-- <LangText text="Select City/Province" /> --{" "}
								</option>
								{provinces?.map((item, i) => (
									<option value={`${item.province}`} key={i}>
										{item.name}
									</option>
								))}
							</select>
							<label className="tf-field-label fw-4 text_black-2" htmlFor="country">
								Province/City
							</label>
						</div>
						{userUpdateForm.errors.location && userUpdateForm.touched.location ? (
							<span className="error-input">{userUpdateForm.errors.location}</span>
						) : null}
					</div>
					<div className="tf-field style-1 mb_15">
						<input
							className="tf-field-input tf-input"
							placeholder=" "
							type="text"
							id="property-4"
							name="address"
							onChange={userUpdateForm.handleChange}
							onBlur={userUpdateForm.handleBlur}
							value={userUpdateForm.values.address}
						/>
						<label className="tf-field-label fw-4 text_black-2" htmlFor="property-4">
							Address
						</label>
					</div>
					{/* <h6 className="mb_20">Account Security</h6>
					<div className="tf-field style-1 mb_15">
						<input
							className="tf-field-input tf-input"
							placeholder=" "
							type="password"
							autoComplete="new-password"
							id="property4"
							name="currentPass"
							onChange={userUpdateForm.handleChange}
							onBlur={userUpdateForm.handleBlur}
							value={userUpdateForm.values.currentPass}
						/>
						<label className="tf-field-label fw-4 text_black-2" htmlFor="property4">
							Current password
						</label>
					</div>
					<div className="tf-field style-1 mb_15">
						<input
							className="tf-field-input tf-input"
							placeholder=" "
							type="password"
							id="property5"
							autoComplete="new-password"
							name="newPass"
							onChange={userUpdateForm.handleChange}
							onBlur={userUpdateForm.handleBlur}
							value={userUpdateForm.values.newPass}
						/>
						<label className="tf-field-label fw-4 text_black-2" htmlFor="property5">
							New password
						</label>
					</div>
					<div className="tf-field style-1">
						<input
							className="tf-field-input tf-input"
							placeholder=" "
							type="password"
							id="property6"
							autoComplete="new-password"
							name="confirmPass"
							onChange={userUpdateForm.handleChange}
							onBlur={userUpdateForm.handleBlur}
							value={userUpdateForm.values.confirmPass}
						/>
						<label className="tf-field-label fw-4 text_black-2" htmlFor="property6">
							Confirm password
						</label>
					</div>
					{userUpdateForm.errors.confirmPass && userUpdateForm.touched.confirmPass ? (
						<span className="error-input">{userUpdateForm.errors.confirmPass}</span>
					) : null} */}
					<div className="mb_15 mt-3">
						<button type="submit" className="tf-btn w-100 radius-15 btn-fill animate-hover-btn justify-content-center">
							Save Changes
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}
