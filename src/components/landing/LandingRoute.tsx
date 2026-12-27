"use client"

import LandingPage from "./LandingPage"
import { landingContent } from "../../data/landing"
import { useSiteBooking } from "../layout/SiteLayout"

export default function LandingRoute() {
	const onBook = useSiteBooking()
	return <LandingPage {...landingContent} onBook={onBook} />
}
