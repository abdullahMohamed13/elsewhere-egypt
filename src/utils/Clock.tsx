"use client";

import * as React from "react";

export default function Clock({ timeZone }: { timeZone: string }) {
	const [time, setTime] = React.useState("");
	React.useEffect(() => {
		let formatter: Intl.DateTimeFormat;
		try {
			formatter = new Intl.DateTimeFormat("en-GB", {
				hour: "2-digit",
				minute: "2-digit",
				timeZone,
			});
		} catch {
			formatter = new Intl.DateTimeFormat("en-GB", {
				hour: "2-digit",
				minute: "2-digit",
			});
		}
		const tick = () => setTime(formatter.format(new Date()));
		tick();
		const id = window.setInterval(tick, 15000);
		return () => window.clearInterval(id);
	}, [timeZone]);

	return <time>{time || "--:--"}</time>;
}
