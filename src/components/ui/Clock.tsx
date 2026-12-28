"use client";

import * as React from "react";

export default function Clock({ timeZone }: { timeZone: string }) {
	const [time, setTime] = React.useState("");
	React.useEffect(() => {
		let formatter: Intl.DateTimeFormat;
		let offsetFormatter: Intl.DateTimeFormat;
		try {
			formatter = new Intl.DateTimeFormat("en-GB", {
				hour: "2-digit",
				minute: "2-digit",
				timeZone,
			});
			offsetFormatter = new Intl.DateTimeFormat("en", {
				timeZone,
				timeZoneName: "longOffset",
			});
		} catch {
			formatter = new Intl.DateTimeFormat("en-GB", {
				hour: "2-digit",
				minute: "2-digit",
			});
			offsetFormatter = new Intl.DateTimeFormat("en", {
				timeZoneName: "longOffset",
			});
		}
		const tick = () => {
			const now = new Date();
			const offset = offsetFormatter
				.formatToParts(now)
				.find((part) => part.type === "timeZoneName")?.value
				.replace(/^GMT/, "UTC");
			setTime(`${formatter.format(now)} ${offset ?? "UTC"}`);
		};
		tick();
		const id = window.setInterval(tick, 15000);
		return () => window.clearInterval(id);
	}, [timeZone]);

	return <time>{time || "--:--"}</time>;
}
