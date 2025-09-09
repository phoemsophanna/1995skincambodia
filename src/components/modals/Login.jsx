"use client";
import { setToken } from "@/features/userSlice";
import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { useFormik } from "formik";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { api } from "@/utlis/config";
import { closeModal } from "@/utlis/closeModal";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { setAfterLoginRegister } from "@/features/masterSlice";
import { validatePhoneNumber } from "@/util/Validation";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

export default function Login() {
	const [showHide, setShowHid] = useState(false);
	const [userLoginErrorMessage, setUserLoginErrorMessage] = useState("");
	const { afterLoginRegister } = useSelector((state) => state.master);
	const router = useRouter();
	const { t } = useTranslation();
	const dispatch = useDispatch();

	const [isLoading, setLoading] = useState(false);
	const loginForm = useFormik({
		enableReinitialize: true,

		initialValues: {
			userLogin: "",
			// userPass: "",
		},
		validationSchema: Yup.object().shape({
			userLogin: Yup.string().required("Please enter your phone number!"),
			// userPass: Yup.string().required("Please enter your password!"),
		}),
		onSubmit: async (values) => {
			var isAllowLogin = true;
			
			if (validatePhoneNumber(values.userLogin)) {
				isAllowLogin = true;
			} else {
				isAllowLogin = false;
			}

			if (isAllowLogin) {
				setLoading(true);
				setUserLoginErrorMessage("");
				await axios
					.request({
						method: "post",
						maxBodyLength: Infinity,
						url: `${api.BASE_URL}/login`,
						headers: {
							"Content-Type": "application/json",
						},
						data: values,
					})
					.then((res) => {
						if (res.data.status === 200) {
							toast.success("Your account login successfully!");
							dispatch(setToken(res.data.token));
							closeModal("login");
							if (afterLoginRegister) {
								router.push(afterLoginRegister);
							}
							dispatch(setAfterLoginRegister(""));
						} else {
							toast.error(res.data.message);
						}
					})
					.catch((err) => {
						console.error("Error:", err);
						toast.error("Something went wrong!");
					})
					.finally(() => setLoading(false));
			} else {
				setUserLoginErrorMessage(t("validate_phone"));
			}
		},
	});

	const registerGoogle = async (u) => {
		await axios
			.request({
				method: "post",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/google-auth`,
				headers: {
					"Content-Type": "application/json",
				},
				data: {
					fullname: u?.name,
					userLogin: u?.email,
				},
			})
			.then((res) => {
				if (res.data.status === 200) {
					toast.success("Your account register successfully!");
					dispatch(setToken(res.data.token));
					closeModal("login");
					if (afterLoginRegister) {
						router.push(afterLoginRegister);
					}
					dispatch(setAfterLoginRegister(""));
				} else {
					toast.error(res.data.message);
				}
			})
			.catch((err) => {
				console.error("Error:", err);
				toast.error("Something went wrong!");
			});
	};

	const getUserInfo = async (userToken) => {
		await axios
			.get(`https://www.googleapis.com/oauth2/v1/userinfo?access_token=${userToken}`, {
				headers: {
					Authorization: `Bearer ${userToken}`,
					Accept: "application/json",
				},
			})
			.then((res) => {
				registerGoogle(res.data);
			})
			.catch((err) => console.log(err));
	};

	const loginWithGoogle = useGoogleLogin({
		onSuccess: (codeResponse) => {
			getUserInfo(codeResponse.access_token);
		},
		onError: (error) => console.log("Login Failed:", error),
	});

	function onPhoneNumberEmailChange(e) {
		if (validatePhoneNumber(e.target.value)) {
			setUserLoginErrorMessage("");
		} else {
			setUserLoginErrorMessage(t("validate_phone"));
		}
	}

	return (
		<div className="modal modalCentered fade form-sign-in modal-part-content" id="login">
			<div className="modal-dialog modal-dialog-centered">
				<div className="modal-content">
					<div className="header">
						<div className="demo-title">
							<LangText text="Log in" />
						</div>
						<span className="icon-close icon-close-popup" data-bs-dismiss="modal" />
					</div>
					<div className="tf-login-form">
						<form
							onSubmit={(e) => {
								e.preventDefault();
								loginForm.handleSubmit();
								return false;
							}}
							action="#"
							acceptCharset="utf-8"
						>
							<div className="tf-field style-1">
								<input
									className="tf-field-input tf-input"
									placeholder=" "
									type="text"
									name="userLogin"
									onChange={loginForm.handleChange}
									onBlur={loginForm.handleBlur}
									value={loginForm.values.userLogin}
									id="phone_number_login"
									onKeyUp={onPhoneNumberEmailChange}
								/>
								<label className="tf-field-label" htmlFor="phone_number_login">
									<LangText text="Phone Number *" />
								</label>
							</div>
							{loginForm.errors.userLogin && loginForm.touched.userLogin ? <span className="error-input">{loginForm.errors.userLogin}</span> : null}
							{userLoginErrorMessage && !loginForm.errors.userLogin ? <p className="error-input">{userLoginErrorMessage}</p> : null}
							{/* <div className="tf-field style-1">
								<input
									className="tf-field-input tf-input"
									placeholder=" "
									type={showHide ? "text" : "password"}
									name="userPass"
									onChange={loginForm.handleChange}
									onBlur={loginForm.handleBlur}
									value={loginForm.values.userPass}
									autoComplete="current-password"
								/>
								<label className="tf-field-label" htmlFor="">
									<LangText text="Password *" />
								</label>
							</div>
							{loginForm.errors.userPass && loginForm.touched.userPass ? <span className="error-input">{loginForm.errors.userPass}</span> : null} */}
							{/* <div>
								<a href="#forgotPassword" data-bs-toggle="modal" className="btn-link link">
									<LangText text="Forgot your password?" />
								</a>
							</div> */}
							<div className="bottom">
								<div className="w-100">
									{isLoading ? (
										<button type="button" disabled className="tf-btn btn-fill animate-hover-btn w-100 justify-content-center">
											<div className="spinner-border spinner-border-sm text-light" role="status">
												<span className="visually-hidden">Loading...</span>
											</div>{" "}
											{t("Login...")}
										</button>
									) : (
										<button type="submit" className="tf-btn btn-fill animate-hover-btn w-100 justify-content-center">
											<span>
												<LangText text="Log in" />
											</span>
										</button>
									)}
								</div>
								{/* <div className="w-100">
									<button
										type="button"
										className="tf-btn btn-fill animate-hover-btn w-100 justify-content-center"
										style={{ padding: "10px" }}
										onClick={() => loginWithGoogle()}
									>
										<img src="/images/icons8-google.svg" style={{ width: "25px", marginRight: "16px" }} />
										<span>
											<LangText text="Log in with Google" />
										</span>
									</button>
								</div> */}
							</div>
							<div className="w-100">
								<a href="#register" data-bs-toggle="modal" className="btn-link fw-6 w-100 link">
									<LangText text="New customer? Create your account" />
									<i className="icon icon-arrow1-top-left" />
								</a>
							</div>
						</form>
					</div>
				</div>
			</div>
		</div>
	);
}
