"use client"

import { DayPicker } from "react-day-picker"
import type { CSSProperties } from "react"
import "react-day-picker/style.css"

type CalendarProps = {
  selected?: Date
  onSelect: (date: Date | undefined) => void
}

export function Calendar({ selected, onSelect }: CalendarProps) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return (
    <DayPicker
      mode="single"
      selected={selected}
      onSelect={onSelect}
      disabled={{ before: today }}
      showOutsideDays={false}
      className="booking-calendar"
      style={{
        "--rdp-accent-color": "#718c4c",
        "--rdp-accent-background-color": "#e8ecdf",
        color: "#455a35",
      } as CSSProperties}
      aria-label="Choose a preferred journey enquiry date"
    />
  )
}
