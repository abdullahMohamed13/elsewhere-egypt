"use client"

import { useLayoutEffect, useRef, useState, type FormEvent } from "react"
import { gsap } from "gsap"
import { Calendar } from "./ui/calendar"
import ProgressIndicator from "./ui/progress-indicator"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog"
import { useLiquidNotification } from "./ui/liquid-glass-notification"

type BookingDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const stepTitles = ["Choose a date", "Your name", "Your email"] as const
const stepDescriptions = [
  "Choose a date for a conversation about your trip.",
  "Tell us what to call you.",
  "Where should we send your journey details?",
] as const

export default function BookingDialog({ open, onOpenChange }: BookingDialogProps) {
  const notify = useLiquidNotification()
  const formRef = useRef<HTMLFormElement>(null)
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [date, setDate] = useState<Date>()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  useLayoutEffect(() => {
    const form = formRef.current
    if (!open || !form) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const context = gsap.context(() => {
      if (reducedMotion) return

      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } })
      timeline
        .fromTo(".booking-form-heading", { autoAlpha: 0, y: -14, filter: "blur(5px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.48 })
        .fromTo(
          ".booking-step-panel",
          { autoAlpha: 0, y: 24, scale: 0.96, rotationX: 5, filter: "blur(7px)" },
          { autoAlpha: 1, y: 0, scale: 1, rotationX: 0, filter: "blur(0px)", duration: 0.62, ease: "back.out(1.25)" },
          "-=0.2",
        )

      if (step === 1) {
        timeline.fromTo(
          ".booking-calendar-wrap .rdp-day_button",
          { autoAlpha: 0, scale: 0.68, y: 8, rotation: -8 },
          { autoAlpha: 1, scale: 1, y: 0, rotation: 0, duration: 0.34, stagger: { each: 0.009, from: "center" }, ease: "back.out(1.7)" },
          "-=0.14",
        )
      } else {
        timeline
          .fromTo(".booking-date-summary", { autoAlpha: 0, x: -12 }, { autoAlpha: 1, x: 0, duration: 0.34 }, "-=0.1")
          .fromTo(".booking-fields label", { autoAlpha: 0, x: 18 }, { autoAlpha: 1, x: 0, duration: 0.38, stagger: 0.1, ease: "back.out(1.25)" }, "-=0.08")
          .fromTo(".booking-step-actions", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.36 }, "-=0.1")
      }
    }, form)

    return () => context.revert()
  }, [open, step])

  useLayoutEffect(() => {
    const form = formRef.current
    if (!open || !date || !form || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const selectedDay = form.querySelector(".rdp-selected .rdp-day_button")
    if (!selectedDay) return

    const context = gsap.context(() => {
      gsap.fromTo(selectedDay, { scale: 0.65, rotation: -24 }, { scale: 1, rotation: 0, duration: 0.48, ease: "back.out(2)" })
    }, form)

    return () => context.revert()
  }, [date, open])

  function handleOpenChange(nextOpen: boolean) {
    onOpenChange(nextOpen)
    if (!nextOpen) setStep(1)
  }

  function continueStep() {
    if (step === 1 && date) setStep(2)
    if (step === 2 && name.trim()) setStep(3)
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!date || !name.trim() || !email.trim()) {
      notify({ title: "A few details first", message: "Add your name and email, and choose a date to talk through your journey." })
      return
    }

    const formattedDate = new Intl.DateTimeFormat("en", {
      dateStyle: "full",
      timeZone: "Africa/Cairo",
    }).format(date)
    notify({ title: "Journey enquiry received", message: `Thanks, ${name.trim()}. Your preferred date is ${formattedDate}. We’ll follow up at ${email.trim()}.` })
    handleOpenChange(false)
  }

  const formattedDate = date ? new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(date) : ""
  const canContinue = step === 1 ? Boolean(date) : step === 2 ? Boolean(name.trim()) : true

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="booking-dialog">
        <form ref={formRef} className="booking-form" onSubmit={submit}>
          <div className="booking-form-heading">
            <div>
              <DialogTitle className="booking-title">{stepTitles[step - 1]}</DialogTitle>
              <DialogDescription className="booking-description">{stepDescriptions[step - 1]}</DialogDescription>
            </div>
            <DialogClose className="booking-close" aria-label="Close booking form">
              <span aria-hidden="true">×</span>
            </DialogClose>
          </div>

          <div className="booking-step-content booking-step-panel" key={step}>
            {step === 1 ? (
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
                  <span>Preferred date</span>
                  <b>{formattedDate}</b>
                  <button type="button" onClick={() => setStep(1)}>Change</button>
                </div>
                <div className="booking-fields">
                  {step === 2 ? (
                    <label>
                      <span>Name</span>
                      <input autoComplete="name" name="name" required value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" />
                    </label>
                  ) : (
                    <label>
                      <span>Email</span>
                      <input autoComplete="email" name="email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
                    </label>
                  )}
                </div>
              </div>
            )}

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
  )
}
