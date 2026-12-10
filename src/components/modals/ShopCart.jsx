"use client";
import { useContextElement } from "@/context/Context";
import { api } from "@/utlis/config";
import { formatCurrency } from "@/utlis/numberFormat";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import dynamic from "next/dynamic";
import { setAfterLoginRegister } from "@/features/masterSlice";
const LangText = dynamic(() => import("@/util/LangText"), { ssr: false });

export default function ShopCart() {
	const router = useRouter();
	const dispatch = useDispatch();
	const { lang } = useSelector((state) => state.master);
	const [promotionPrice, setPromotionPrice] = useState(0.0);
	const [updateProduct, setUpdateProduct] = useState(false);
	const [minusTotal, setMinusTotal] = useState(0.0);
	const [promotion, setPromotion] = useState(null);
	const { cartProducts, totalPrice, setCartProducts, selectedCurrency, user } = useContextElement();
	const { freeDeliveryCharge, deliveryNote, deliveryNoteZero, textViewCart, textLoginViewCart, contact } = useSelector((state) => state.master);
	// console.log(totalPrice,minusTotal,((totalPrice - minusTotal) / parseFloat(freeDeliveryCharge.from)) * 100);
	const setQuantity = (id, quantity, color) => {
		if (quantity >= 1) {
			const item = cartProducts.filter((elm) => elm.id == id && elm.color == color)[0];
			const items = [...cartProducts];
			const itemIndex = items.indexOf(item);
			item.quantity = quantity;
			items[itemIndex] = item;
			setCartProducts(items);
		}
	};

	const removeItem = (id, color) => {
		setCartProducts((pre) => {
			const items = pre.filter((elm) => (elm.id == id ? (elm.color ? (elm.color == color ? false : true) : false) : true));
			return [...items];
		});
	};

	useEffect(() => {
		if(!updateProduct) {
			resetCartProduct();
			setUpdateProduct(true);
			setTimeout(() => {
				setUpdateProduct(false);
			}, 1000);
		}
	},[cartProducts]);

	const resetCartProduct = async () => {
		cartProducts.map(async (pre) => {
			await axios
				.request({
					method: "get",
					maxBodyLength: Infinity,
					url: `${api.BASE_URL}/product-detail-cart/${pre.id}`,
					headers: {
						"Content-Type": "application/json",
						"Accept-Language": lang,
					},
				})
				.then((res) => {
					const product = res.data.data;
					
					const item = {
						...product,
						productQty: pre ? pre.productQty : product.quantity,
						quantity: pre.quantity ? pre.quantity : 1,
						productSet: []
					};

					const itemReset = cartProducts.find((q) => q.id == item.id);
					let items = [...cartProducts];
					console.log(cartProducts);
					const itemIndex = items.indexOf(itemReset);
					items[itemIndex] = item;
					setCartProducts(items);
				})
				.catch((err) => {
					console.error("Error:", err);
				});
		});
	}

	const removeItemSet = (id, productSet) => {
		setCartProducts((pre) => {
			const items = pre.filter((elm) => (elm.id == id ? (elm.productSet ? (elm.productSet == productSet ? false : true) : false) : true));
			return [...items];
		});
	};



	const linkTo = (href) => {
		router.push(href);
	};

	useEffect(() => {
		const productQty = cartProducts?.reduce((ac, c) => ac + (c?.isPromotionGift ? c.quantity : 0), 0);
		// const notIncludeFreeDelivery = cartProducts?.reduce((accumulator, product) => {
		// 	let price = product.price;
		// 	if (product.discount > 0) {
		// 		price = product.price - product.discount;
		// 	}
		// 	return accumulator + (!product?.isFreeDelivery ? product.quantity * price : 0.0);
		// }, 0);
		// setMinusTotal(notIncludeFreeDelivery);
		checkPromotion(productQty);
	}, [cartProducts, totalPrice]);

	const checkPromotion = async (qty) => {
		await axios
			.request({
				method: "get",
				maxBodyLength: Infinity,
				url: `${api.BASE_URL}/pcqty/${qty}`,
				headers: {
					"Content-Type": "application/json",
				},
			})
			.then((res) => {
				const pL = res.data.result;
				setPromotionPrice(pL ? (pL.discountPrice / 100.0) * totalPrice : 0.0);
				setPromotion(pL);
			})
			.catch((err) => {
				console.error("Error:", err);
				setPromotionPrice(0.0);
				setPromotion(null);
			});
	};

	return (
		<div className="modal fullRight fade modal-shopping-cart" id="shoppingCart">
			<div className="modal-dialog">
				<div className="modal-content">
					<div className="header">
						<div className="title fw-5">
							<LangText text="Shopping cart" />
						</div>
						<span className="icon-close icon-close-popup" data-bs-dismiss="modal" />
					</div>
					<div className="wrap">
						{freeDeliveryCharge?.from > 0 ? (
							<div className="tf-mini-cart-threshold">
								<div className="tf-progress-bar">
									<span
										style={{
											width:
												((totalPrice - minusTotal) / parseFloat(freeDeliveryCharge.from)) * 100 >= 100
													? "calc(100% + 21px)"
													: `calc(${((totalPrice - minusTotal) / parseFloat(freeDeliveryCharge.from)) * 100}% + 21px)`,
										}}
									>
										<div className="progress-car">
											{contact?.isChristmas ? (
												<>
													<style>{`
														@keyframes santaSleighRide {
															0%, 100% { transform: translateY(0px) rotate(0deg); }
															25% { transform: translateY(-1.5px) rotate(-2deg); }
															50% { transform: translateY(0px) rotate(0deg); }
															75% { transform: translateY(-1px) rotate(1.5deg); }
														}
														@keyframes reindeerGallop {
															0%, 100% { transform: translateY(0px) rotate(0deg); }
															50% { transform: translateY(-2px) rotate(-4deg); }
														}
														@keyframes santaSparkle {
															0%, 100% { opacity: 0.25; transform: scale(0.8); }
															50% { opacity: 1; transform: scale(1.15); }
														}
														.santa-sleigh-anim {
															animation: santaSleighRide 1.4s ease-in-out infinite;
															transform-origin: 14px 16px;
														}
														.santa-reindeer-anim {
															animation: reindeerGallop 0.7s ease-in-out infinite;
															transform-origin: 36px 16px;
														}
														.santa-sparkle-1 {
															animation: santaSparkle 1.1s ease-in-out infinite;
															transform-origin: center center;
														}
														.santa-sparkle-2 {
															animation: santaSparkle 1.1s ease-in-out 0.55s infinite;
															transform-origin: center center;
														}
													`}</style>
													<svg
														xmlns="http://www.w3.org/2000/svg"
														width="32"
														height="20"
														viewBox="0 0 46 24"
														aria-hidden="true"
													>
														{/* Twinkling magic sparkles behind sleigh */}
														<circle cx="2" cy="8" r="0.9" fill="#f5c542" className="santa-sparkle-1" />
														<circle cx="3" cy="14" r="0.8" fill="#f5c542" className="santa-sparkle-2" />

														{/* Santa & Sleigh */}
														<g className="santa-sleigh-anim">
															{/* Gift present in back of sleigh */}
															<rect x="5" y="7.5" width="5" height="5" rx="0.8" fill="#1e7e34" />
															<rect x="7" y="7.5" width="1" height="5" fill="#f5c542" />
															<rect x="5" y="9.5" width="5" height="1" fill="#f5c542" />
															{/* Santa body & head */}
															<circle cx="14.5" cy="9.5" r="2.6" fill="#ffd7ba" />
															<path d="M12 10.4c0 1.5 1.1 2.5 2.5 2.5s2.5-1 2.5-2.5H12z" fill="#ffffff" />
															<path d="M12 8.5c0-1.7 1.2-3 2.7-3 1.3 0 2.2.8 2.4 2.1l1.7.9H12z" fill="#c81e2b" />
															<circle cx="19" cy="8.5" r="0.95" fill="#ffffff" />
															<rect x="11.8" y="8" width="5.4" height="1" rx="0.5" fill="#ffffff" />
															{/* Sleigh body */}
															<path
																d="M4 11.5h8.5l2 2.5H22c1.3 0 2.5-.8 3-2 .2-.6.9-.7 1.2-.2.4.7.3 1.7-.3 2.4-.7 1-1.8 2.3-3.5 2.3H7c-1.7 0-3-1.5-3-3.3v-1.7z"
																fill="#c81e2b"
															/>
															<path d="M4 11.5h8.5l.8 1H4v-1z" fill="#f5c542" />
															{/* Sleigh runners */}
															<path
																d="M3 19.5h20.5c1.7 0 3-1 3.6-2.3"
																fill="none"
																stroke="#d49b1a"
																strokeWidth="1.5"
																strokeLinecap="round"
															/>
															<line x1="8" y1="16.5" x2="8" y2="19.5" stroke="#d49b1a" strokeWidth="1.4" />
															<line x1="18" y1="16.5" x2="18" y2="19.5" stroke="#d49b1a" strokeWidth="1.4" />
														</g>

														{/* Reins */}
														<path
															d="M23 13.5 Q28 15 32.5 12"
															fill="none"
															stroke="#d49b1a"
															strokeWidth="0.9"
															strokeLinecap="round"
														/>

														{/* Galloping Reindeer */}
														<g className="santa-reindeer-anim">
															{/* Antlers */}
															<path
																d="M37 8 L36 4.5 M36 6 L34.5 5 M38 8 L39.5 4.5 M39 6 L40.5 5"
																fill="none"
																stroke="#5c3a21"
																strokeWidth="1.1"
																strokeLinecap="round"
															/>
															{/* Body */}
															<ellipse cx="33.5" cy="14" rx="4.2" ry="2.3" fill="#8b5a2b" />
															{/* Tail */}
															<circle cx="29.2" cy="13.2" r="0.9" fill="#f5e6d3" />
															{/* Neck & Head */}
															<path d="M36 13.5 L37.5 9.5 L39.5 10 L38 14.5 Z" fill="#8b5a2b" />
															<ellipse cx="39.5" cy="9.8" rx="2.5" ry="1.6" fill="#8b5a2b" />
															{/* Red Rudolph Nose */}
															<circle cx="42" cy="9.8" r="0.9" fill="#e63946" />
															{/* Eye */}
															<circle cx="39.6" cy="9.3" r="0.45" fill="#1a1a1a" />
															{/* Legs */}
															<line x1="30.5" y1="15.8" x2="29" y2="19.5" stroke="#6e4420" strokeWidth="1.3" strokeLinecap="round" />
															<line x1="32" y1="16" x2="31.5" y2="19.5" stroke="#6e4420" strokeWidth="1.3" strokeLinecap="round" />
															<line x1="35.5" y1="15.8" x2="37.5" y2="19.2" stroke="#6e4420" strokeWidth="1.3" strokeLinecap="round" />
															<line x1="36.8" y1="15.4" x2="39.5" y2="18.2" stroke="#6e4420" strokeWidth="1.3" strokeLinecap="round" />
														</g>
													</svg>
												</>
											) : (
												<svg 
													xmlns="http://www.w3.org/2000/svg" 
													fill="#47341e" 
													width={"22px"} 
													height={"22px"} 
													viewBox="0 0 50 50"
												>
													<path d="M37.164062 9C35.776026 9 34.510655 9.3013275 33.511719 9.859375C32.988328 10.151763 32.515961 10.541523 32.181641 11.013672 A 1.0001 1.0001 0 0 0 32 11L27 11 A 1.0001 1.0001 0 1 0 27 13L31.744141 13C31.8002 13.266576 31.898056 13.517555 32.03125 13.75 A 1.0001 1.0001 0 0 0 32.015625 14.179688C32.988434 19.530138 32.72952 25.149528 31.335938 29.306641C30.639146 31.385197 29.661456 33.087325 28.478516 34.234375C27.295576 35.381425 25.942196 36 24.267578 36C23.14423 36 22.237532 35.240694 21.890625 33.435547C21.543718 31.6304 21.955647 28.844708 23.869141 25.496094 A 1.0001 1.0001 0 0 0 23.931641 25.361328C24.316967 25.240604 24.678959 25.104473 24.994141 24.916016C25.478772 24.626238 26.005859 24.113335 26.005859 23.367188C26.005859 22.669659 25.835925 21.975755 25.525391 21.353516C25.370124 21.042396 25.180417 20.748361 24.902344 20.490234C24.62427 20.232108 24.213494 19.994141 23.716797 19.994141L14.28125 19.994141C14.182933 19.994141 14.091091 20.010399 14 20.027344L14 14 A 1.0001 1.0001 0 0 0 13 13L2 13 A 1.0001 1.0001 0 0 0 1 14L1 24 A 1.0001 1.0001 0 1 0 1 26L9.6640625 26C5.5053486 28.756038 4.0507813 32.683594 4.0507812 32.683594 A 1.0001 1.0001 0 0 0 4.7246094 33.960938L6.9023438 34.583984C6.3345384 35.595724 6 36.761065 6 38C6 41.854334 9.1456661 45 13 45C16.854334 45 20 41.854334 20 38L24.267578 38L32.060547 38C32.179715 38.986751 32.484448 39.717662 32.982422 40.226562C33.636252 40.89474 34.488004 41 35 41C35.218658 41 35.425951 40.949517 35.623047 40.876953C36.723498 43.307626 39.169773 45 42 45C45.853698 45 49 41.853698 49 38C49 37.195185 48.849318 36.425861 48.597656 35.703125C48.954075 35.603867 49.335495 35.406193 49.599609 35.060547C49.900433 34.666813 50 34.186166 50 33.720703C50 33.240869 49.875943 32.847389 49.623047 32.275391C49.370151 31.703392 48.970149 31.038348 48.363281 30.400391C47.229681 29.208715 45.34262 28.162063 42.585938 28.027344C42.525187 22.544809 39.819751 18.179454 38.097656 15.943359C38.396238 15.902164 38.671967 15.836607 38.927734 15.740234C39.428973 15.551366 39.862484 15.206717 40.117188 14.791016C40.626593 13.959613 40.509766 13.158415 40.509766 12.498047C40.509766 11.839768 40.626373 11.04221 40.117188 10.210938C39.862595 9.7953008 39.429108 9.4488016 38.927734 9.2597656C38.426361 9.0707297 37.857706 8.9997194 37.164062 9 z M 37.164062 11 A 1.0001 1.0001 0 0 0 37.166016 11C37.708372 10.999781 38.050639 11.068691 38.220703 11.132812C38.390767 11.196933 38.389452 11.216922 38.412109 11.253906C38.457419 11.327886 38.509766 11.778326 38.509766 12.498047C38.509766 13.219679 38.457209 13.672497 38.412109 13.746094C38.389559 13.782894 38.390899 13.803054 38.220703 13.867188C38.050459 13.931319 37.706618 14 37.164062 14C36.621082 14 36.10646 13.936107 35.650391 13.828125C35.642762 13.826319 35.636502 13.824096 35.628906 13.822266L34.865234 13.566406C34.732587 13.510803 34.597787 13.456831 34.486328 13.394531C33.865379 13.047451 33.6875 12.70423 33.6875 12.498047C33.6875 12.293566 33.865264 11.952421 34.486328 11.605469C35.107392 11.258516 36.0781 11 37.164062 11 z M 3 15L12 15L12 23.269531C11.999257 23.302165 11.994141 23.334532 11.994141 23.367188C11.994141 23.383055 11.999522 23.398228 12 23.414062L12 24L3 24L3 15 z M 34.095703 15.419922L34.164062 15.443359C34.419392 15.547893 34.687824 15.635542 34.966797 15.710938L35.400391 15.855469C35.603266 16.064068 40.416852 21.211285 40.486328 28.125C36.33626 28.755066 32.596901 31.894476 32.066406 36L29.382812 36C29.534032 35.871631 29.727656 35.810961 29.871094 35.671875C31.36306 34.225175 32.462588 32.239803 33.232422 29.943359C34.626475 25.784844 34.808484 20.562233 34.095703 15.419922 z M 14.439453 22.005859L23.560547 22.005859C23.598267 22.047929 23.658837 22.120163 23.724609 22.251953C23.854125 22.511473 23.92226 22.886315 23.951172 23.193359C23.762075 23.304956 23.361888 23.460906 22.830078 23.585938C21.757049 23.83821 20.167583 23.994141 18.435547 23.994141C16.704636 23.994141 15.413577 23.831872 14.671875 23.603516C14.308545 23.491653 14.096642 23.361921 14.021484 23.298828C14.034504 22.980653 14.131328 22.540778 14.275391 22.251953C14.341151 22.120114 14.401762 22.047935 14.439453 22.005859 z M 14.193359 26L18.15625 26C18.252521 26.000837 18.336896 26.005859 18.435547 26.005859C18.534824 26.005859 18.628203 26.000868 18.726562 26L21.527344 26C20.112855 29.001093 19.524751 31.727674 19.925781 33.814453C20.087601 34.656491 20.441432 35.36725 20.867188 36L19.140625 36L6.484375 32.384766C7.0140076 31.131905 8.7498356 27.597205 14.193359 26 z M 42 30C44.618246 30 46.053799 30.874962 46.914062 31.779297C47.344195 32.231464 47.624615 32.703202 47.792969 33.083984C47.961323 33.464767 48 33.840037 48 33.720703C48 33.812653 48.007306 33.76497 48.003906 33.78125C47.812448 33.81052 47.200239 33.77275 46.392578 33.65625C44.730245 33.416369 42.244663 33.027822 39.628906 34.070312 A 1.0001 1.0001 0 0 0 39.628906 34.072266C37.384303 34.968985 36.320563 36.506059 35.734375 37.640625C35.441281 38.207908 35.232494 38.674093 35.091797 38.880859C34.951106 39.087577 35.072978 39 35 39C34.701996 39 34.553826 38.974948 34.410156 38.828125C34.267292 38.682125 34.00296 38.227374 34 37.017578C34.042301 35.545163 34.61662 34.207109 35.513672 33.095703C37.040517 31.251351 39.519935 30 42 30 z M 8.8339844 35.134766L11.113281 35.787109C10.461821 36.339358 10 37.088037 10 38C10 39.64497 11.35503 41 13 41C14.64497 41 16 39.64497 16 38C16 37.639611 15.73216 37.393621 15.613281 37.072266L17.980469 37.748047C17.984719 37.832637 18 37.914271 18 38C18 40.773666 15.773666 43 13 43C10.226334 43 8 40.773666 8 38C8 37.054661 8.2605192 36.177234 8.7128906 35.425781 A 1.0001 1.0001 0 0 0 8.8339844 35.134766 z M 43.441406 35.390625C44.388158 35.394776 45.289306 35.518661 46.107422 35.636719C46.216447 35.652451 46.312533 35.661776 46.417969 35.677734C46.78446 36.372266 47 37.156089 47 38C47 40.772302 44.772302 43 42 43C39.661758 43 37.727993 41.399855 37.173828 39.246094C37.28571 39.017046 37.391354 38.787779 37.509766 38.558594C37.914189 37.775833 38.400152 36.996821 39.5 36.355469C39.185732 36.829379 39 37.394292 39 38C39 39.64497 40.35503 41 42 41C43.64497 41 45 39.64497 45 38C45 36.878997 44.362894 35.905249 43.441406 35.390625 z M 13 37C13.56503 37 14 37.43497 14 38C14 38.56503 13.56503 39 13 39C12.43497 39 12 38.56503 12 38C12 37.43497 12.43497 37 13 37 z M 42 37C42.56503 37 43 37.43497 43 38C43 38.56503 42.56503 39 42 39C41.43497 39 41 38.56503 41 38C41 37.43497 41.43497 37 42 37 z"/>
												</svg>
											)}
											{/* <svg width={22} height={22} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
												<g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
												<g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
												<g id="SVGRepo_iconCarrier">
													{" "}
													<path
														d="M7.2502 8.99999C7.2502 8.58578 7.58599 8.24999 8.0002 8.24999H11.0002C11.4144 8.24999 11.7502 8.58578 11.7502 8.99999C11.7502 9.4142 11.4144 9.74999 11.0002 9.74999H8.0002C7.58599 9.74999 7.2502 9.4142 7.2502 8.99999Z"
														fill="#000"
													></path>{" "}
													<path
														fillRule="evenodd"
														clipRule="evenodd"
														d="M1.28869 2.76282C1.41968 2.36986 1.84442 2.15749 2.23737 2.28848L2.54176 2.38994C3.16813 2.5987 3.69746 2.77513 4.1137 2.96876C4.55613 3.17459 4.94002 3.42968 5.23112 3.83355C5.52222 4.23743 5.64282 4.68229 5.69817 5.16711C5.70129 5.19437 5.70421 5.222 5.70696 5.24999L16.511 5.24999C17.4869 5.24995 18.3034 5.24992 18.9278 5.34236C19.5793 5.4388 20.2076 5.66048 20.6038 6.26138C21 6.86229 20.9563 7.5271 20.7883 8.16384C20.6273 8.77419 20.3057 9.52462 19.9212 10.4216L19.4544 11.5109C19.2778 11.923 19.1224 12.2855 18.961 12.5725C18.7862 12.8832 18.5728 13.1653 18.2497 13.3784C17.9266 13.5914 17.5832 13.6764 17.2288 13.7147C16.9014 13.75 16.507 13.75 16.0587 13.75H6.15378C6.22758 13.8839 6.31252 13.9943 6.40921 14.091C6.68598 14.3677 7.07455 14.5482 7.80832 14.6468C8.56367 14.7484 9.56479 14.75 11.0002 14.75H19.0002C19.4144 14.75 19.7502 15.0858 19.7502 15.5C19.7502 15.9142 19.4144 16.25 19.0002 16.25H10.9453C9.57776 16.25 8.47541 16.25 7.60845 16.1335C6.70834 16.0125 5.95047 15.7536 5.34855 15.1516C4.74664 14.5497 4.48774 13.7918 4.36673 12.8917C4.25017 12.0248 4.25018 10.9225 4.2502 9.55487L4.2502 6.88303C4.2502 6.17003 4.24907 5.69826 4.20785 5.33726C4.16883 4.99541 4.10068 4.83052 4.01426 4.71062C3.92784 4.59072 3.79296 4.47392 3.481 4.3288C3.15155 4.17554 2.70435 4.02527 2.02794 3.79981L1.76303 3.7115C1.37008 3.58052 1.15771 3.15578 1.28869 2.76282ZM5.80693 12.25H16.022C16.5179 12.25 16.8305 12.249 17.0678 12.2234C17.287 12.1997 17.3713 12.1608 17.424 12.1261C17.4766 12.0914 17.5455 12.0292 17.6537 11.8371C17.7707 11.629 17.8948 11.3421 18.0901 10.8863L18.5187 9.88631C18.9332 8.91911 19.2087 8.2713 19.3379 7.78124C19.4636 7.30501 19.3999 7.16048 19.3515 7.08712C19.3032 7.01376 19.1954 6.89831 18.7082 6.82619C18.2068 6.75196 17.5029 6.74999 16.4506 6.74999H5.7502C5.75021 6.78023 5.75021 6.81069 5.7502 6.84138L5.7502 9.49999C5.7502 10.672 5.75127 11.5544 5.80693 12.25Z"
														fill="#000"
													></path>{" "}
													<path
														fillRule="evenodd"
														clipRule="evenodd"
														d="M7.5002 21.75C6.25756 21.75 5.2502 20.7426 5.2502 19.5C5.2502 18.2573 6.25756 17.25 7.5002 17.25C8.74284 17.25 9.7502 18.2573 9.7502 19.5C9.7502 20.7426 8.74284 21.75 7.5002 21.75ZM6.7502 19.5C6.7502 19.9142 7.08599 20.25 7.5002 20.25C7.91442 20.25 8.2502 19.9142 8.2502 19.5C8.2502 19.0858 7.91442 18.75 7.5002 18.75C7.08599 18.75 6.7502 19.0858 6.7502 19.5Z"
														fill="#000"
													></path>{" "}
													<path
														fillRule="evenodd"
														clipRule="evenodd"
														d="M14.2502 19.5001C14.2502 20.7427 15.2576 21.7501 16.5002 21.7501C17.7428 21.7501 18.7502 20.7427 18.7502 19.5001C18.7502 18.2574 17.7428 17.2501 16.5002 17.2501C15.2576 17.2501 14.2502 18.2574 14.2502 19.5001ZM16.5002 20.2501C16.086 20.2501 15.7502 19.9143 15.7502 19.5001C15.7502 19.0859 16.086 18.7501 16.5002 18.7501C16.9144 18.7501 17.2502 19.0859 17.2502 19.5001C17.2502 19.9143 16.9144 20.2501 16.5002 20.2501Z"
														fill="#000"
													></path>{" "}
												</g>
											</svg> */}
										</div>
									</span>
								</div>
								{/* {freeDeliveryCharge.from - totalPrice > 0 ? (
									selectedCurrency?.value == "kh" ? (
										<div
											className="tf-progress-msg"
											dangerouslySetInnerHTML={{
												__html: deliveryNote?.replace(
													"<price>",
													`<strong>
														${formatCurrency(parseFloat(freeDeliveryCharge.from - totalPrice > 0 ? freeDeliveryCharge.from - totalPrice : 0) * selectedCurrency.exchangeRate)}
														៛
													</strong>`
												),
											}}
										></div>
									) : (
										<div
											className="tf-progress-msg"
											dangerouslySetInnerHTML={{
												__html: deliveryNote?.replace(
													"<price>",
													`<strong>
														$${parseFloat(freeDeliveryCharge.from - totalPrice > 0 ? freeDeliveryCharge.from - totalPrice : 0).toFixed(2)}
													</strong>`
												),
											}}
										></div>
									)
								) : null} */}
								{
									freeDeliveryCharge.from - totalPrice > 0 ? (
										<div
											className="tf-progress-msg"
											dangerouslySetInnerHTML={{
												__html: `Buy <strong>
														$${parseFloat(freeDeliveryCharge.from - totalPrice > 0 ? freeDeliveryCharge.from - totalPrice : 0).toFixed(2)}
													</strong> more to enjoy Free Shipping`
											}}
										></div>
									) : (
										<div
											className="tf-progress-msg"
											dangerouslySetInnerHTML={{
												__html: `Enjoy free shipping`
											}}
										></div>
									)
								}
								{/* {freeDeliveryCharge.from - totalPrice <= 0 ? (
									selectedCurrency?.value == "kh" ? (
										<div
											className="tf-progress-msg"
											dangerouslySetInnerHTML={{
												__html: deliveryNoteZero?.replace(
													"<price>",
													`<strong>
														${formatCurrency(parseFloat(freeDeliveryCharge.from - totalPrice > 0 ? freeDeliveryCharge.from - totalPrice : 0) * selectedCurrency.exchangeRate)}
														៛
													</strong>`
												),
											}}
										></div>
									) : (
										<div
											className="tf-progress-msg"
											dangerouslySetInnerHTML={{
												__html: deliveryNoteZero?.replace(
													"<price>",
													`<strong>
														$${parseFloat(freeDeliveryCharge.from - totalPrice > 0 ? freeDeliveryCharge.from - totalPrice : 0).toFixed(2)}
													</strong>`
												),
											}}
										></div>
									)
								) : null} */}
							</div>
						) : null}

						<div className="tf-mini-cart-wrap">
							<div className="tf-mini-cart-main">
								<div className="tf-mini-cart-sroll">
									<div className="tf-mini-cart-items">
										{cartProducts?.map((elm, i) => (
											<div key={i} className="tf-mini-cart-item">
												<div className="tf-mini-cart-image">
													<a onClick={() => linkTo(`/shop/${elm.id}`)} href="#" data-bs-dismiss="modal">
														<img
															alt="image"
															src={`${api.RESOURCE}${elm.color ? elm.color.images[0] : elm.imgSrc}`}
															width={668}
															height={932}
															style={{ objectFit: "cover" }}
														/>
													</a>
												</div>
												<div className="tf-mini-cart-info">
													<div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
														<div style={{ width: "80%" }}>
															<a className="title link" onClick={() => linkTo(`/shop/${elm.id}`)} href="#" data-bs-dismiss="modal">
																{elm.title}
															</a>
															{elm.color ? (
																<div className="meta-variant" style={{ "--meta-variant-color": elm.color.value }}>
																	{elm.color.label} {elm.color?.sku ? ` (${elm.color?.sku})` : ""}
																</div>
															) : null}
														</div>
														<div style={{ padding: "0px", margin: "0px", lineHeight: "16px" }}>
															{selectedCurrency?.value == "kh" ? (
																elm?.discount ? (
																	<div style={{ display: "flex", marginTop: "8px" }}>
																		<span className="new-price fw-6">
																			{formatCurrency((elm.price - elm.discount) * selectedCurrency.exchangeRate)}៛
																		</span>
																		<span className="old-price fw-6" style={{ marginLeft: "8px" }}>
																			{formatCurrency(elm.price * selectedCurrency.exchangeRate)}៛
																		</span>
																	</div>
																) : (
																	<span className="price fw-6">{formatCurrency(elm.price * selectedCurrency.exchangeRate)}៛</span>
																)
															) : elm?.discount ? (
																<div style={{ display: "flex", marginTop: "8px" }}>
																	<span className="new-price fw-6">${(elm.price - elm.discount - (elm?.countDown ? Number(elm.countDown.discount) : 0)).toFixed(2)}</span>
																	<span className="old-price fw-6" style={{ marginLeft: "8px" }}>
																		${elm.price.toFixed(2)}
																	</span>
																</div>
															) : elm?.countDown ? (
																<div style={{ display: "flex", marginTop: "8px" }}>
																	<span className="new-price fw-6">${(elm.price - (elm?.countDown ? Number(elm.countDown.discount) : 0)).toFixed(2)}</span>
																	<span className="old-price fw-6" style={{ marginLeft: "8px" }}>
																		${elm.price.toFixed(2)}
																	</span>
																</div>
															) : (
																<span className="price fw-6">${(elm.price).toFixed(2)}</span>
															)}
														</div>
													</div>
													{elm?.productSet?.length > 0
														? elm?.productSet.map((ps, index) => (
																<div key={index} className="popup-cart-product-set">
																	<img
																		src={`${api.RESOURCE}${ps.images.length > 0 ? ps.images[0] : elm.imgSrc}`}
																		width={35}
																		height={35}
																		style={{ objectFit: "cover" }}
																	/>
																	<div className="product-set-title">
																		<p className="product-set-label">{ps.label}</p>
																		<p>{ps.sku}</p>
																	</div>
																	<div className="product-set-qty">x {ps.selectQty}</div>
																</div>
														  ))
														: null}
													<div className="tf-mini-cart-btns">
														{elm?.productSet?.length > 0 ? (
															<span>{elm.quantity} Set(s)</span>
														) : (
															<div className="wg-quantity small">
																<span
																	className="btn-quantity minus-btn"
																	onClick={() => (elm.quantity > 0 ? setQuantity(elm.id, elm.quantity - 1, elm.color) : null)}
																>
																	-
																</span>
																<input
																	type="text"
																	name="number"
																	value={elm.quantity}
																	min={1}
																	onChange={(e) => setQuantity(elm.id, e.target.value / 1, elm.color)}
																/>
																<span
																	className="btn-quantity plus-btn"
																	onClick={() => (elm.productQty > elm.quantity ? setQuantity(elm.id, elm.quantity + 1, elm.color) : null)}
																>
																	+
																</span>
															</div>
														)}
														<div
															className="tf-mini-cart-remove"
															style={{ cursor: "pointer" }}
															onClick={() => (elm?.productSet?.length > 0 ? removeItemSet(elm.id, elm.productSet) : removeItem(elm.id, elm.color))}
														>
															<LangText text="Remove" />
														</div>
													</div>
												</div>
											</div>
										))}

										{!cartProducts?.length && (
											<div className="container">
												<div className="row align-items-center mt-5 mb-5">
													<div className="col-12 fs-18">
														<LangText text="Your shop cart is empty" />
													</div>
													<div className="col-12 mt-3">
														<a
															onClick={() => linkTo(`/shop?filter_by=shop-all`)}
															href="#"
															data-bs-dismiss="modal"
															className="tf-btn btn-fill animate-hover-btn  w-100 justify-content-center"
															style={{ width: "fit-content" }}
														>
															<LangText text="Explore Products!" />
														</a>
													</div>
												</div>
											</div>
										)}

										{promotion && promotion.gift ? (
											<div className="container">
												<div className="row align-items-center mt-5 mb-5">
													<div className="col-12 fs-16">
														<strong>Promotion Gift</strong>: {promotion.planName}
													</div>
													<div className="col-md-6 col-8 mt-3">
														<img src={`${api.RESOURCE}${promotion.gift}`} alt="promotion" style={{ width: "100%", borderRadius: "16px" }} />
													</div>
												</div>
											</div>
										) : null}
									</div>
								</div>
							</div>
							<div className="tf-mini-cart-bottom">
								<div className="tf-mini-cart-bottom-wrap p-0">
									<div className="tf-mini-cart-line m-0" />
								</div>
							</div>
							<div className="tf-mini-cart-bottom">
								<div className="tf-mini-cart-bottom-wrap" style={{ paddingTop: "12px" }}>
									{user ? (
										<p className="mb-2">
											<LangText text={textViewCart} />
										</p>
									) : (
										<p className="mb-2">
											<a href="#login" data-bs-toggle="modal" className="fw-6">
												Log in/sign up
											</a>{" "}
											<LangText text={textLoginViewCart} />
										</p>
									)}

									{promotion ? (
										<div className="tf-cart-totals-discounts">
											<div className="tf-cart-total">
												<LangText text="Promotion" />
											</div>
											<div className="tf-totals-total-value">{promotion.planName}</div>
										</div>
									) : null}

									<div className="tf-cart-totals-discounts total">
										<div className="tf-cart-total">
											<LangText text="Subtotal" />
										</div>
										{selectedCurrency?.value == "kh" ? (
											<div className="tf-totals-total-value fw-6">
												KHR {formatCurrency((totalPrice - promotionPrice) * selectedCurrency.exchangeRate)}៛
											</div>
										) : (
											<div className="tf-totals-total-value fw-6">${(totalPrice - promotionPrice).toFixed(2)} USD</div>
										)}
									</div>

									<div className="tf-mini-cart-view-checkout">
										{user ? (
											<a
												onClick={() => linkTo(`/checkout`)}
												href="#"
												data-bs-dismiss="modal"
												className="tf-btn btn-fill animate-hover-btn  w-100 justify-content-center"
											>
												<span>
													<LangText text="Check out" />
												</span>
											</a>
										) : (
											<a
												href="#login"
												data-bs-toggle="modal"
												className="tf-btn btn-fill animate-hover-btn  w-100 justify-content-center"
												onClick={() => dispatch(setAfterLoginRegister("/checkout"))}
											>
												<span>
													<LangText text="Check out" />
												</span>
											</a>
										)}
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
