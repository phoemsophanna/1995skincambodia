"use client";
import React from "react";
import { useSelector } from "react-redux";

export default function Map() {
	const { contact } = useSelector((state) => state.master);
	return (
		<div id="embed_map" className="w-100" dangerouslySetInnerHTML={{__html: contact?.embedMap }}></div>
	);
}
