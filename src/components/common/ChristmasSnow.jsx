"use client";
import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";

export default function ChristmasSnow({
	maxFlakes = 100,
	areaPerFlake = 22000,
	speed = 2,
	opacity = 1,
}) {
	const canvasRef = useRef(null);
	const { contact } = useSelector((state) => state.master);
	const isChristmas = Boolean(contact?.isChristmas);

	useEffect(() => {
		if (!isChristmas) return;
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d");
		if (
			!canvas ||
			!ctx ||
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
		) {
			return;
		}

		const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

		const makeSprite = (radius, draw) => {
			const offscreen = document.createElement("canvas");
			offscreen.width = offscreen.height = Math.ceil(2 * radius * dpr);
			const offCtx = offscreen.getContext("2d");
			if (offCtx) {
				offCtx.scale(dpr, dpr);
				offCtx.shadowColor = "rgba(0, 0, 0, 0.28)";
				offCtx.shadowBlur = 1.5 * dpr;
				draw(offCtx);
			}
			return offscreen;
		};

		const makeCircleSprite = (radius) =>
			makeSprite(radius, (c) => {
				const grad = c.createRadialGradient(
					radius,
					radius,
					0,
					radius,
					radius,
					0.7 * radius
				);
				grad.addColorStop(0, "#fff");
				grad.addColorStop(0.6, "#fff");
				grad.addColorStop(1, "rgba(255, 255, 255, 0)");
				c.fillStyle = grad;
				c.beginPath();
				c.arc(radius, radius, 0.7 * radius, 0, 2 * Math.PI);
				c.fill();
			});

		const baseVariant = {
			r: 2.6,
			sprite: makeCircleSprite(2.6),
			turns: false,
		};

		const variants = [
			baseVariant,
			{ r: 3.4, sprite: makeCircleSprite(3.4), turns: false },
			{ r: 4.6, sprite: makeCircleSprite(4.6), turns: false },
			{ r: 6, sprite: makeCircleSprite(6), turns: false },
			{
				r: 10,
				sprite: makeSprite(10, (c) => {
					c.translate(10, 10);
					c.strokeStyle = "#fff";
					c.lineWidth = 2;
					c.lineCap = "round";
					const armLen = 10 - c.lineWidth - 1.5;
					for (let i = 0; i < 6; i++) {
						c.rotate(Math.PI / 3);
						c.beginPath();
						c.moveTo(0, 0);
						c.lineTo(0, -armLen);
						c.moveTo(0, -(0.55 * armLen));
						c.lineTo(-(0.3 * armLen), -(0.82 * armLen));
						c.moveTo(0, -(0.55 * armLen));
						c.lineTo(0.3 * armLen, -(0.82 * armLen));
						c.stroke();
					}
				}),
				turns: true,
			},
		];

		let width = 0;
		let height = 0;
		const flakes = [];

		const createFlake = (startY) => {
			const { r, sprite, turns } =
				variants[Math.floor(Math.random() * variants.length)] ?? baseVariant;
			return {
				x: Math.random() * width,
				y: startY,
				r,
				fall:
					(turns
						? 18 + 12 * Math.random()
						: 10 + 8 * r + 8 * Math.random()) * speed,
				sway: 6 + 18 * Math.random(),
				phase: 6.3 * Math.random(),
				angle: 6.3 * Math.random(),
				spin: turns ? (Math.random() - 0.5) * 1.2 : 0,
				alpha: Math.min(0.95, 0.55 + 0.06 * r) * opacity,
				sprite,
			};
		};

		const resize = () => {
			width = canvas.clientWidth;
			height = canvas.clientHeight;
			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

			const targetCount = Math.min(
				maxFlakes,
				Math.round((width * height) / areaPerFlake)
			);
			while (flakes.length < targetCount) {
				flakes.push(createFlake(Math.random() * height));
			}
			flakes.length = targetCount;
		};

		let lastTime = performance.now();
		let rafId = 0;

		const tick = (now) => {
			rafId = requestAnimationFrame(tick);
			if (now - lastTime < 32) return;

			const dt = Math.min((now - lastTime) / 1000, 0.05);
			lastTime = now;
			ctx.clearRect(0, 0, width, height);

			for (const flake of flakes) {
				flake.y += flake.fall * dt;
				flake.phase += dt;
				flake.angle += flake.spin * dt;

				if (flake.y - flake.r > height) {
					Object.assign(flake, createFlake(-flake.r));
				}

				ctx.globalAlpha = flake.alpha;
				const drawX = flake.x + Math.sin(flake.phase) * flake.sway;

				if (flake.spin) {
					ctx.save();
					ctx.translate(drawX, flake.y);
					ctx.rotate(flake.angle);
					ctx.drawImage(
						flake.sprite,
						-flake.r,
						-flake.r,
						2 * flake.r,
						2 * flake.r
					);
					ctx.restore();
				} else {
					ctx.drawImage(
						flake.sprite,
						drawX - flake.r,
						flake.y - flake.r,
						2 * flake.r,
						2 * flake.r
					);
				}
			}
		};

		resize();
		window.addEventListener("resize", resize);
		rafId = requestAnimationFrame(tick);

		return () => {
			cancelAnimationFrame(rafId);
			window.removeEventListener("resize", resize);
		};
	}, [isChristmas, maxFlakes, areaPerFlake, speed, opacity]);

	if (!isChristmas) {
		return null;
	}

	return (
		<canvas
			ref={canvasRef}
			aria-hidden="true"
			style={{
				position: "fixed",
				inset: 0,
				width: "100%",
				height: "100%",
				pointerEvents: "none",
				zIndex: 9999,
			}}
		/>
	);
}
