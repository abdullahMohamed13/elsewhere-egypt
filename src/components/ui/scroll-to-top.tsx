"use client";

import * as React from "react";

const RING_RADIUS = 25;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

function clamp(value: number) {
	return Math.min(1, Math.max(0, value));
}

export default function ScrollToTop() {
	const [visible, setVisible] = React.useState(false);
	const barRef = React.useRef<SVGCircleElement>(null);

	React.useEffect(() => {
		const work = document.querySelector<HTMLElement>('[data-sec="work"]');
		if (!work) return;

		let raf = 0;
		const update = () => {
			raf = 0;
			const scrolled = window.scrollY;
			const viewport = window.innerHeight;
			const max = Math.max(
				0,
				document.documentElement.scrollHeight - viewport,
			);
			const rect = work.getBoundingClientRect();
			const workTop = rect.top + scrolled;
			const appearAt = Math.min(
				max,
				Math.max(0, workTop - viewport * 0.75),
			);
			const span = max - appearAt;
			const progress =
				span > 0
					? clamp((scrolled - appearAt) / span)
					: scrolled >= appearAt
						? 1
						: 0;

			setVisible(scrolled > 0 && rect.top <= viewport * 0.75);

			const bar = barRef.current;
			if (bar) {
				bar.style.strokeDashoffset = String(RING_LENGTH * (1 - progress));
				bar.style.opacity = progress > 0.001 ? "1" : "0";
			}
		};
		const request = () => {
			if (!raf) raf = window.requestAnimationFrame(update);
		};

		window.addEventListener("scroll", request, { passive: true });
		window.addEventListener("resize", request);
		const observer =
			typeof ResizeObserver !== "undefined"
				? new ResizeObserver(request)
				: null;
		observer?.observe(document.body);
		request();

		return () => {
			window.removeEventListener("scroll", request);
			window.removeEventListener("resize", request);
			observer?.disconnect();
			window.cancelAnimationFrame(raf);
		};
	}, []);

	const scrollToTop = () => {
		window.scrollTo({
			top: 0,
			behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
				? "auto"
				: "smooth",
		});
	};

	return (
		<button
			type="button"
			className="ovs-top-progress"
			aria-label="Go to the top"
			aria-hidden={!visible || undefined}
			tabIndex={visible ? 0 : -1}
			data-show={visible ? "" : undefined}
			onClick={scrollToTop}
		>
			<svg
				className="ovs-top-progress-ring"
				viewBox="0 0 56 56"
				aria-hidden="true"
			>
				<circle
					className="ovs-top-progress-track"
					cx="28"
					cy="28"
					r={RING_RADIUS}
				/>
				<circle
					ref={barRef}
					className="ovs-top-progress-bar"
					cx="28"
					cy="28"
					r={RING_RADIUS}
					transform="rotate(-90 28 28)"
					strokeDasharray={RING_LENGTH}
					strokeDashoffset={RING_LENGTH}
				/>
			</svg>
			<svg
				className="ovs-top-progress-icon"
				viewBox="0 0 24 24"
				aria-hidden="true"
			>
				<path
					d="M5.5 14.5 12 8l6.5 6.5"
					fill="none"
					stroke="currentColor"
					strokeWidth="2.1"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
			<span className="ovs-top-progress-tip" aria-hidden="true">
				Go to the top
			</span>
		</button>
	);
}
