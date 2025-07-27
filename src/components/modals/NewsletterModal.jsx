"use client";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { usePathname } from "next/navigation";
import { api } from "@/utlis/config";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import { registerAd } from "@/features/masterSlice";

export default function NewsletterModal() {
	const pathname = usePathname();
  const [imagePopup, setImagePopup] = useState(null);
  const { banners, isRegisterAd } = useSelector((state) => state.master);
  const dispatch = useDispatch();

	const modalElement = useRef();
	useEffect(() => {
    if (banners && banners.image && !isRegisterAd) {
      const showModal = async () => {
        if (pathname === "/") {
          const bootstrap = await import("bootstrap"); // dynamically import bootstrap
          const myModal = new bootstrap.Modal(document.getElementById("newsletterPopup"), {
            keyboard: false,
          });
  
          // Show the modal after a delay using a promise
          await new Promise((resolve) => setTimeout(resolve, 750));
          myModal.show();
  
          modalElement.current.addEventListener("hidden.bs.modal", () => {
            myModal.hide();
          });
        }
      };
  
      showModal();
      dispatch(registerAd());
    }
	}, [pathname, banners, isRegisterAd]);

  useEffect(() => {
    if (banners) {
      setImagePopup(banners.image);
    }
  }, [banners]);

	return (
		<div ref={modalElement} className="modal modalCentered fade auto-popup modal-newleter" id="newsletterPopup">
			<div className="modal-dialog modal-dialog-centered">
				<div className="modal-content">
					<div className="modal-top">
            <a href={banners?.navigator} target="_blank">
              <img
                className="lazyload"
                data-src={imagePopup ? `${api.RESOURCE}${imagePopup}` : '/images/item/banner-newleter.jpg'}
                alt="home-01"
                width={938}
                height={538}
                src={imagePopup ? `${api.RESOURCE}${imagePopup}` : '/images/item/banner-newleter.jpg'}
              />
            </a>
						<span className="icon icon-close btn-hide-popup" data-bs-dismiss="modal" />
					</div>
				</div>
			</div>
		</div>
	);
}
