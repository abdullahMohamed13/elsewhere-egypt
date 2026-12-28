"use client";

import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { gsap } from "gsap";
import { Check } from "lucide-react";
import { Calendar } from "./ui/calendar";
import ImageSkeleton from "./ui/image-skeleton";
import ProgressIndicator from "./ui/progress-indicator";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogTitle,
} from "./ui/dialog";
import { useLiquidNotification } from "./ui/liquid-glass-notification";
import { projects } from "@/src/data/projects";

type BookingDialogProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
};

const stepTitles = [
	"Choose your journey",
	"Choose a date",
	"Your details",
] as const;
const stepDescriptions = [
	"Which experience would you like to take?",
	"Choose a date for a conversation about your trip.",
	"Tell us who you are and where to reach you.",
] as const;

function JourneyImage({
	src,
	alt,
	width,
	height,
}: {
	src: string;
	alt: string;
	width: number;
	height: number;
}) {
	const [loaded, setLoaded] = useState(false);
	const imageRef = useRef<HTMLImageElement>(null);
	useEffect(() => {
		const image = imageRef.current;
		if (image?.complete && image.naturalWidth > 0) setLoaded(true);
	}, [src]);

	return (
		<>
			{!loaded ? <ImageSkeleton /> : null}
			<img
				ref={imageRef}
				className={loaded ? "is-loaded" : undefined}
				src={src}
				alt={alt}
				srcSet={`${src.replace("960", "480")} 480w, ${src.replace("960", "720")} 720w, ${src} 960w, ${src.replace("960", "1600")} 1600w`}
				sizes="(max-width: 620px) 45vw, 280px"
				width={width}
				height={height}
				loading="lazy"
				decoding="async"
				onLoad={() => setLoaded(true)}
			/>
		</>
	);
}

export default function BookingDialog({
	open,
	onOpenChange,
}: BookingDialogProps) {
	const notify = useLiquidNotification();
	const formRef = useRef<HTMLFormElement>(null);
	const [step, setStep] = useState<1 | 2 | 3>(1);
	const [journey, setJourney] = useState("");
	const [date, setDate] = useState<Date>();
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");

	useLayoutEffect(() => {
		const form = formRef.current;
		if (!open || !form) return;

		const reducedMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		const context = gsap.context(() => {
			if (reducedMotion) return;

			const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
			timeline
				.fromTo(
					".booking-form-heading",
					{ autoAlpha: 0, y: -14, filter: "blur(5px)" },
					{ autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.48 },
				)
				.fromTo(
					".booking-step-panel",
					{
						autoAlpha: 0,
						y: 24,
						scale: 0.96,
						rotationX: 5,
						filter: "blur(7px)",
					},
					{
						autoAlpha: 1,
						y: 0,
						scale: 1,
						rotationX: 0,
						filter: "blur(0px)",
						duration: 0.62,
						ease: "back.out(1.25)",
					},
					"-=0.2",
				);

			if (step === 2) {
				timeline.fromTo(
					".booking-calendar-wrap .rdp-day_button",
					{ autoAlpha: 0, scale: 0.68, y: 8, rotation: -8 },
					{
						autoAlpha: 1,
						scale: 1,
						y: 0,
						rotation: 0,
						duration: 0.34,
						stagger: { each: 0.009, from: "center" },
						ease: "back.out(1.7)",
					},
					"-=0.14",
				);
			} else if (step === 3) {
				timeline
					.fromTo(
						".booking-date-summary",
						{ autoAlpha: 0, x: -12 },
						{ autoAlpha: 1, x: 0, duration: 0.34 },
						"-=0.1",
					)
					.fromTo(
						".booking-fields label",
						{ autoAlpha: 0, x: 18 },
						{
							autoAlpha: 1,
							x: 0,
							duration: 0.38,
							stagger: 0.1,
							ease: "back.out(1.25)",
						},
						"-=0.08",
					);
			}
		}, form);

		return () => context.revert();
	}, [open, step]);

	useLayoutEffect(() => {
		const form = formRef.current;
		if (
			!open ||
			!date ||
			!form ||
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
		)
			return;

		const selectedDay = form.querySelector(".rdp-selected .rdp-day_button");
		if (!selectedDay) return;

		const context = gsap.context(() => {
			gsap.fromTo(
				selectedDay,
				{ scale: 0.65, rotation: -24 },
				{ scale: 1, rotation: 0, duration: 0.48, ease: "back.out(2)" },
			);
		}, form);

		return () => context.revert();
	}, [date, open]);

	function handleOpenChange(nextOpen: boolean) {
		onOpenChange(nextOpen);
		if (!nextOpen) setStep(1);
	}

	function continueStep() {
		if (step === 1 && journey) setStep(2);
		if (step === 2 && date) setStep(3);
	}

	function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (!journey || !date || !name.trim() || !email.trim()) {
			notify({
				title: "A few details first",
				message: "Choose a journey and date, then add your name and email.",
			});
			return;
		}

		const formattedDate = new Intl.DateTimeFormat("en", {
			dateStyle: "full",
			timeZone: "Africa/Cairo",
		}).format(date);
		const selectedJourney =
			projects.find((project) => project.client === journey)?.client ?? journey;
		notify({
			title: "Journey enquiry received",
			message: `Thanks, ${name.trim()}. We’ll follow up about ${selectedJourney} for ${formattedDate} at ${email.trim()}.`,
		});
		handleOpenChange(false);
	}

	const formattedDate = date
		? new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(date)
		: "";
	const canContinue =
		step === 1
			? Boolean(journey)
			: step === 2
				? Boolean(date)
				: Boolean(name.trim() && email.trim());

	return (
		<Dialog open={open} onOpenChange={handleOpenChange}>
			<DialogContent className="booking-dialog">
				<form ref={formRef} className="booking-form" onSubmit={submit}>
					<div className="booking-form-heading">
						<div>
							<DialogTitle className="booking-title">
								{stepTitles[step - 1]}
							</DialogTitle>
							<DialogDescription className="booking-description">
								{stepDescriptions[step - 1]}
							</DialogDescription>
						</div>
						<DialogClose
							className="booking-close"
							aria-label="Close booking form"
						>
							<span aria-hidden="true">×</span>
						</DialogClose>
					</div>

					<div
						className={`booking-step-content${step === 1 ? " booking-step-journeys" : ""}`}
					>
						<div className="booking-step-panel" key={step}>
							{step === 1 ? (
								<div
									className="booking-journeys"
									role="group"
									aria-label="Choose a journey"
								>
									{projects.map((project) => (
										<button
											key={project.client}
											type="button"
											className={`booking-journey${journey === project.client ? " booking-journey-selected" : ""}`}
											aria-pressed={journey === project.client}
											onClick={() => setJourney(project.client)}
										>
											<span className="booking-journey-image">
												{project.image ? (
													<JourneyImage
														src={project.image}
														alt={project.imageAlt || project.client}
														width={project.imageWidth || 1600}
														height={project.imageHeight || 900}
													/>
												) : null}
											</span>
											<span className="booking-journey-copy">
												<b>{project.client}</b>
												<small>{project.kind}</small>
											</span>
											{journey === project.client ? (
												<span
													className="booking-journey-check"
													aria-hidden="true"
												>
													<Check size={15} strokeWidth={2.5} />
												</span>
											) : null}
										</button>
									))}
								</div>
							) : step === 2 ? (
								<div className="booking-date-field">
									<span className="booking-label">Preferred date</span>
									<div className="booking-calendar-wrap">
										<Calendar selected={date} onSelect={setDate} />
									</div>
									<p className="booking-selected-date" aria-live="polite">
										{formattedDate || "Select a date"}
									</p>
								</div>
							) : (
								<div className="booking-contact-fields">
									<div className="booking-date-summary">
										<span>Journey</span>
										<b>{journey}</b>
										<button type="button" onClick={() => setStep(1)}>
											Change
										</button>
									</div>
									<div className="booking-date-summary">
										<span>Preferred date</span>
										<b>{formattedDate}</b>
										<button type="button" onClick={() => setStep(2)}>
											Change
										</button>
									</div>
									<div className="booking-fields">
										<label>
											<span>Name</span>
											<input
												autoComplete="name"
												name="name"
												required
												value={name}
												onChange={(event) => setName(event.target.value)}
												placeholder="Your name"
											/>
										</label>
										<label>
											<span>Email</span>
											<input
												autoComplete="email"
												name="email"
												type="email"
												required
												value={email}
												onChange={(event) => setEmail(event.target.value)}
												placeholder="you@example.com"
											/>
										</label>
									</div>
								</div>
							)}
						</div>
						<ProgressIndicator
							step={step}
							canContinue={canContinue}
							onBack={() => setStep((current) => (current === 3 ? 2 : 1))}
							onContinue={continueStep}
						/>
					</div>
				</form>
			</DialogContent>
		</Dialog>
	);
}
