"use client";
import "/public/main.css";
import "photoswipe/dist/photoswipe.css";
import "rc-slider/assets/index.css";
import { GoogleOAuthProvider } from "@react-oauth/google";
import WOW from "@/utlis/wow";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { store } from "@/features/store";
import { Provider } from "react-redux";
import "@/util/i18n";
import NextTopLoader from "nextjs-toploader";
import MobileError from "@/components/common/MobileError";
import ChristmasSnow from "@/components/common/ChristmasSnow";

export default function RootLayout({ children }) {
	const pathname = usePathname();
	useEffect(() => {
		if (typeof window !== "undefined") {
			// Import the script only on the client side
			import("bootstrap/dist/js/bootstrap.esm").then(() => {
				// Module is imported, you can access any exported functionality if
			});
		}
	}, []);
	useEffect(() => {
		if (typeof window !== "undefined") {
			const handleScroll = () => {
				const header = document.querySelector("header");
				if (window.scrollY > 100) {
					header?.classList?.add("header-bg");
				} else {
					header?.classList?.remove("header-bg");
				}
			};

			window.addEventListener("scroll", handleScroll);

			// Cleanup function to remove event listener on component unmount
			return () => {
				window.removeEventListener("scroll", handleScroll);
			};
		}
	}, []); // Empty dependency array means this effect runs once on mount and cleans up on unmount

	const [scrollDirection, setScrollDirection] = useState("down");

	useEffect(() => {
		setScrollDirection("up");
		if (typeof window !== "undefined") {
			const handleScroll = () => {
				const currentScrollY = window.scrollY;

				if (currentScrollY > 250) {
					if (currentScrollY > lastScrollY.current) {
						// Scrolling down
						setScrollDirection("down");
					} else {
						// Scrolling up
						setScrollDirection("up");
					}
				} else {
					// Below 250px
					setScrollDirection("down");
				}

				lastScrollY.current = currentScrollY;
			};

			const lastScrollY = { current: window.scrollY };

			// Add scroll event listener
			window.addEventListener("scroll", handleScroll);

			// Cleanup: remove event listener when component unmounts
			return () => {
				window.removeEventListener("scroll", handleScroll);
			};
		}
	}, [pathname]);
	useEffect(() => {
		if (typeof window != undefined) {
			// Close any open modal
			import("bootstrap")
				.then((bootstrap) => {
					const modalElements = document.querySelectorAll(".modal.show");
					modalElements.forEach((modal) => {
						const modalInstance = bootstrap.Modal.getInstance(modal);

						if (modalInstance) {
							modalInstance.hide();
							// modal.setAttribute("aria-hidden", "true"); // Ensure aria-hidden is set when closed
						}
					});

					// Close any open offcanvas
					const offcanvasElements = document.querySelectorAll(".offcanvas.show");
					offcanvasElements.forEach((offcanvas) => {
						const offcanvasInstance = bootstrap.Offcanvas.getInstance(offcanvas);
						if (offcanvasInstance) {
							offcanvasInstance.hide();
							// offcanvas.setAttribute("aria-hidden", "true"); // Ensure aria-hidden is set when closed
						}
					});
				})
				.catch((error) => {
					console.error("Error loading Bootstrap:", error);
				});
		}
	}, [pathname]); // Runs every time the route changes

	useEffect(() => {
		if (typeof window != undefined) {
			const header = document.querySelector("header");
			if (header) {
				if (scrollDirection == "up") {
					header.style.top = "0px";
				} else {
					header.style.top = "-185px";
				}
			}
		}
	}, [scrollDirection]);
	useEffect(() => {
		const wow = new WOW({
			mobile: false,
			live: false,
		});
		wow.init();
	}, [pathname]);

	return (
		<html lang="en" suppressHydrationWarning={true}>
			<head>
				<title>1995Skin CAMBODIA</title>
				<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
				<meta name="apple-mobile-web-app-capable" content="yes" />
			</head>
			<body className="preload-wrapper">
				<NextTopLoader color="#000" showSpinner={false}/>
				<Provider store={store}>
					<GoogleOAuthProvider clientId="1081968796358-tgvq91qjqfbpen1jsrftlnotmfi8eam2.apps.googleusercontent.com">{children}</GoogleOAuthProvider>
					<MobileError />
					<ChristmasSnow />
				</Provider>
			</body>
		</html>
	);
}
