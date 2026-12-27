"use client";

export function NotificationBrandMark() {
	return (
		<svg
			className="notification-logo"
			viewBox="0 0 100 100"
			role="img"
			aria-label="Elsewhere Egypt"
		>
			<rect width="100" height="100" rx="24" fill="#0b170e" />
			<g fill="#f4f6f0">
				<path d="M50 5c-8 7-10 14 0 27 10-13 8-20 0-27Z" />
				<path d="M50 95c8-7 10-14 0-27-10 13-8 20 0 27Z" />
				<path d="M5 50c7 8 14 10 27 0C19 40 12 42 5 50Z" />
				<path d="M95 50c-7-8-14-10-27 0 13 10 20 8 27 0Z" />
			</g>
			<g fill="#c7d98e">
				<path d="M18 18c-2 12 1 19 16 21-2-15-9-18-16-21Z" />
				<path d="M82 18c2 12-1 19-16 21 2-15 9-18 16-21Z" />
				<path d="M18 82c-2-12 1-19 16-21-2 15-9 18-16 21Z" />
				<path d="M82 82c2-12-1-19-16-21 2 15 9 18 16 21Z" />
				<circle cx="50" cy="50" r="8" />
			</g>
		</svg>
	);
}

export function Arrow() {
	return (
		<svg className="ovs-svg ovs-arrow" viewBox="0 0 16 16" aria-hidden="true">
			<path
				d="M3 8h10M9 4l4 4-4 4"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.6"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

export function WatchMarkIcon() {
	return (
		<svg className="ovs-svg" viewBox="0 0 30 24" aria-hidden="true">
			<path
				fill="currentColor"
				d="M1 4.5h5.4l3.2 9.6 3.1-9.6h4.6l3.1 9.6 3.2-9.6H29L22.6 20h-4.4L15 10.6 11.8 20H7.4z"
			/>
		</svg>
	);
}

export function SlashMarkIcon({ uid }: { uid: string }) {
	return (
		<svg className="ovs-svg" viewBox="0 0 24 24" aria-hidden="true">
			<defs>
				<mask id={uid + "sl"}>
					<rect width="24" height="24" fill="#fff" />
					<path
						d="M16.2 7.6c-.9-1-2.3-1.6-4-1.6-2.2 0-3.8 1.1-3.8 2.8 0 1.8 1.6 2.4 3.8 2.9 2.3.5 3.9 1.2 3.9 3.1 0 1.8-1.7 3.1-4 3.1-1.8 0-3.3-.7-4.3-1.9"
						fill="none"
						stroke="#000"
						strokeWidth="2.6"
						strokeLinecap="round"
					/>
				</mask>
			</defs>
			<rect
				x="1.5"
				y="1.5"
				width="21"
				height="21"
				rx="5.5"
				fill="currentColor"
				mask={"url(#" + uid + "sl)"}
			/>
		</svg>
	);
}

export function ScribeMarkIcon() {
	return (
		<svg className="ovs-svg" viewBox="0 0 24 24" aria-hidden="true">
			<circle
				cx="12"
				cy="12"
				r="9.6"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.7"
			/>
			<path
				d="M16.6 9.2A5.2 5.2 0 1 0 17 14.6M12 12h5.4"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.7"
				strokeLinecap="round"
			/>
		</svg>
	);
}

export function KnotMarkIcon() {
	return (
		<svg className="ovs-svg" viewBox="0 0 24 24" aria-hidden="true">
			<path
				fill="currentColor"
				d="M12 1.5c2.7 2.8 2.7 5.8 0 8.6-2.7-2.8-2.7-5.8 0-8.6zm0 12.4c2.7 2.8 2.7 5.8 0 8.6-2.7-2.8-2.7-5.8 0-8.6zM1.5 12c2.8-2.7 5.8-2.7 8.6 0-2.8 2.7-5.8 2.7-8.6 0zm12.4 0c2.8-2.7 5.8-2.7 8.6 0-2.8 2.7-5.8 2.7-8.6 0z"
			/>
		</svg>
	);
}

export function VennMarkIcon() {
	return (
		<svg className="ovs-svg" viewBox="0 0 34 24" aria-hidden="true">
			<path
				d="M10 3.5 18.5 12 10 20.5 1.5 12zM24 3.5 32.5 12 24 20.5 15.5 12z"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.9"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

export function LeafMarkIcon() {
	return (
		<svg className="ovs-svg" viewBox="0 0 24 24" aria-hidden="true">
			<path
				fill="currentColor"
				d="M20 3.5C11 3.6 4.5 8.4 4.5 15c0 1.8.5 3.4 1.4 4.6L3.6 22l1.1 1 2.3-2.3c1.3.9 2.9 1.4 4.6 1.4 6.6 0 9.6-7.6 8.4-18.6zM9 17.6c2.4-3.6 5-6.1 8.3-8.2-2.6 2.6-4.9 5.3-7.2 9z"
			/>
		</svg>
	);
}

/** leaves in a ring around a patch of sky. */
export function BrandMark() {
	return (
		<svg
			className="ovs-svg ovs-brandmark"
			viewBox="0 0 32 32"
			aria-hidden="true"
		>
			{Array.from({ length: 8 }, (_, i) => (
				<path
					key={i}
					transform={"rotate(" + i * 45 + " 16 16)"}
					d="M16 1.6c2.6 1.9 3.6 4.4 2.6 7.2-.6 1.6-1.6 2.4-2.6 2.8-1-.4-2-1.2-2.6-2.8-1-2.8 0-5.3 2.6-7.2z"
					fill="currentColor"
					opacity={i % 2 ? 0.55 : 1}
				/>
			))}
			<circle cx="16" cy="16" r="2.4" fill="currentColor" />
		</svg>
	);
}

export function CultureServiceIcon() {
	return (
		<svg className="ovs-svg" viewBox="0 0 240 160" aria-hidden="true">
			<rect width="240" height="160" fill="var(--ovs-soft)" />
			<circle cx="190" cy="35" r="19" fill="var(--ovs-accent)" opacity=".7" />
			<path d="M0 130h240v30H0z" fill="var(--ovs-leaf2)" />
			<path
				d="M26 130V77l34-25 34 25v53M116 130V66l40-31 40 31v64"
				fill="var(--ovs-card)"
				stroke="var(--ovs-bark)"
				strokeWidth="3"
			/>
			<path
				d="M42 130V91h17v39m37 0V91h17v39m22 0V78h21v52m21 0V78h21v52"
				fill="var(--ovs-accent)"
				opacity=".72"
			/>
			<path d="M20 130h200" stroke="var(--ovs-bark)" strokeWidth="3" />
		</svg>
	);
}

export function FoodServiceIcon() {
	return (
		<svg className="ovs-svg" viewBox="0 0 240 160" aria-hidden="true">
			<rect width="240" height="160" fill="var(--ovs-soft)" />
			<path d="M0 118h240v42H0z" fill="var(--ovs-leaf2)" opacity=".65" />
			<path
				d="M27 122h186l-12-53H39z"
				fill="var(--ovs-card)"
				stroke="var(--ovs-bark)"
				strokeWidth="3"
			/>
			<path
				d="M53 122l-9 38m144-38 9 38"
				stroke="var(--ovs-bark)"
				strokeWidth="4"
			/>
			<ellipse cx="120" cy="83" rx="43" ry="25" fill="var(--ovs-accent)" />
			<ellipse cx="120" cy="79" rx="34" ry="18" fill="var(--ovs-card)" />
			<circle cx="107" cy="77" r="8" fill="var(--ovs-soft)" />
			<circle cx="128" cy="86" r="7" fill="var(--ovs-leaf2)" />
			<circle cx="137" cy="71" r="5" fill="var(--ovs-accent)" />
			<path
				d="M65 52c0-13 10-23 23-23s23 10 23 23m13 0c0-13 10-23 23-23s23 10 23 23"
				fill="none"
				stroke="var(--ovs-bark)"
				strokeWidth="3"
			/>
		</svg>
	);
}

export function NatureServiceIcon() {
	return (
		<svg className="ovs-svg" viewBox="0 0 240 160" aria-hidden="true">
			<rect width="240" height="160" fill="var(--ovs-soft)" />
			<circle cx="187" cy="36" r="20" fill="var(--ovs-accent)" opacity=".7" />
			<path
				d="M0 112 63 53l52 56 40-44 85 65v30H0z"
				fill="var(--ovs-bark)"
				opacity=".6"
			/>
			<path
				d="m0 126 70-48 49 40 39-33 82 51v24H0z"
				fill="var(--ovs-accent)"
				opacity=".78"
			/>
			<path
				d="M0 133c42-10 70 10 112 0s74-9 128 1v26H0z"
				fill="var(--ovs-leaf2)"
			/>
			<path
				d="M38 125c7-24 10-41 8-58m0 28c-15-3-22-10-27-20m28 8c13-5 19-13 22-24m110 66c4-20 3-35-2-48m2 29c-11-3-17-9-21-17m20 8c10-4 15-10 18-18"
				fill="none"
				stroke="var(--ovs-bark)"
				strokeWidth="4"
				strokeLinecap="round"
			/>
			<path
				d="M28 80c-12-9-18-7-20-1 8 8 14 8 20 1m24-10c4-13 11-16 17-12-2 11-8 16-17 12m104 45c-9-8-15-7-18-1 7 8 12 8 18 1m18-25c3-12 10-15 15-11-1 10-7 14-15 11"
				fill="var(--ovs-leaf2)"
			/>
		</svg>
	);
}

export function JourneyServiceIcon() {
	return (
		<svg className="ovs-svg" viewBox="0 0 240 160" aria-hidden="true">
			<rect width="240" height="160" fill="var(--ovs-soft)" />
			<circle cx="188" cy="34" r="19" fill="var(--ovs-accent)" opacity=".72" />
			<path
				d="M0 122 48 89l35 23 42-55 42 50 29-20 44 31v42H0z"
				fill="var(--ovs-leaf2)"
				opacity=".75"
			/>
			<path d="M0 139h240v21H0z" fill="var(--ovs-bark)" opacity=".56" />
			<path
				d="M25 128c28-26 45 9 69-10s39 8 60-12 31 5 60-10"
				fill="none"
				stroke="var(--ovs-card)"
				strokeWidth="5"
				strokeLinecap="round"
				strokeDasharray="2 9"
			/>
			<path
				d="M44 63a25 25 0 1 1 50 0c0 20-25 42-25 42S44 83 44 63z"
				fill="var(--ovs-accent)"
			/>
			<circle cx="69" cy="62" r="8" fill="var(--ovs-card)" />
			<path
				d="m158 36 8 18 18 8-18 8-8 18-8-18-18-8 18-8z"
				fill="var(--ovs-card)"
				stroke="var(--ovs-bark)"
				strokeWidth="2"
			/>
		</svg>
	);
}

export function GrowingTreeIcon({
	crown,
	tips,
}: {
	crown: { x: number; y: number; r: number; l: number }[];
	tips: number[][][];
}) {
	return (
		<svg className="ovs-svg ovs-tree" viewBox="0 0 360 540" aria-hidden="true">
			<circle
				data-sun
				cx="300"
				cy="70"
				r="26"
				fill="var(--ovs-soft)"
				opacity="0.8"
			/>
			<ellipse cx="180" cy="508" rx="130" ry="12" fill="var(--ovs-line)" />
			<g fill="none" stroke="var(--ovs-bark)" strokeLinecap="round">
				<path
					data-grow="0"
					pathLength={1}
					strokeWidth="9"
					d="M180 506 C 176 440, 188 380, 180 320 S 172 200, 182 120"
				/>
				<path
					data-grow="1"
					pathLength={1}
					strokeWidth="4.5"
					d="M181 386 C 152 366, 122 354, 96 332"
				/>
				<path
					data-grow="1"
					pathLength={1}
					strokeWidth="4.5"
					d="M180 356 C 210 340, 238 326, 262 306"
				/>
				<path
					data-grow="2"
					pathLength={1}
					strokeWidth="3.5"
					d="M178 262 C 140 244, 104 238, 70 214"
				/>
				<path
					data-grow="2"
					pathLength={1}
					strokeWidth="3.5"
					d="M182 232 C 220 216, 262 208, 292 186"
				/>
				<path
					data-grow="2"
					pathLength={1}
					strokeWidth="3"
					d="M180 300 C 160 292, 140 286, 122 270"
				/>
			</g>
			<g data-leaves="0">
				<path
					d="M180 470c-18-2-30-12-32-26 16 0 28 8 32 26z"
					fill="var(--ovs-accent)"
				/>
				<path
					d="M181 462c16-6 30-4 38 8-14 6-28 4-38-8z"
					fill="var(--ovs-soft)"
				/>
			</g>
			{tips.map((set, s) => (
				<g data-leaves={s + 1} key={s}>
					{set.map(([x, y], i) => (
						<g key={i}>
							<circle cx={x} cy={y} r="17" fill="var(--ovs-accent)" />
							<circle cx={x + 9} cy={y - 8} r="12" fill="var(--ovs-soft)" />
							<circle cx={x - 10} cy={y - 5} r="9" fill="var(--ovs-leaf2)" />
						</g>
					))}
				</g>
			))}
			<g data-leaves="3">
				{crown.map((c, i) => (
					<circle
						key={i}
						cx={c.x}
						cy={c.y}
						r={c.r}
						fill={
							c.l > 0.66
								? "var(--ovs-soft)"
								: c.l > 0.33
									? "var(--ovs-leaf2)"
									: "var(--ovs-accent)"
						}
						opacity={Number((0.82 + c.l * 0.18).toFixed(3))}
					/>
				))}
			</g>
		</svg>
	);
}
