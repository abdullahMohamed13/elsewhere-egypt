"use client"

import { useState } from "react"
import BookingDialog from "./booking-dialog"
import StudioLanding from "./studio-landing"
import { LiquidNotification } from "./ui/liquid-glass-notification"
import { landingContent } from "../data/landing"

export default function StudioSite() {
  const [bookingOpen, setBookingOpen] = useState(false)

  return (
    <LiquidNotification>
      <StudioLanding {...landingContent} onBook={() => setBookingOpen(true)} />
      <BookingDialog open={bookingOpen} onOpenChange={setBookingOpen} />
    </LiquidNotification>
  )
}
