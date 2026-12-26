"use client"

import { motion } from "framer-motion"
import { ArrowLeft, CircleCheck } from "lucide-react"
import { cn } from "@/src/lib/utils"

type ProgressIndicatorProps = {
  step: 1 | 2 | 3
  canContinue: boolean
  onBack: () => void
  onContinue: () => void
}

export default function ProgressIndicator({ step, canContinue, onBack, onContinue }: ProgressIndicatorProps) {
  const isFirstStep = step === 1

  return (
    <div className="booking-progress">
      <div className="booking-progress-track" role="group" aria-label={`Step ${step} of 3`}>
        {[1, 2, 3].map((dot) => (
          <span
            key={dot}
            className={cn("booking-progress-dot", dot <= step && "booking-progress-dot-active")}
            aria-current={dot === step ? "step" : undefined}
          />
        ))}
        <motion.span
          aria-hidden="true"
          className="booking-progress-fill"
          initial={false}
          animate={{ width: step === 1 ? 24 : step === 2 ? 60 : 96 }}
          transition={{ type: "spring", stiffness: 300, damping: 20, mass: 0.8 }}
        />
      </div>

      <motion.div className="booking-step-actions" layout>
        {!isFirstStep && (
          <motion.button
            type="button"
            initial={{ opacity: 0, width: 0, scale: 0.8 }}
            animate={{ opacity: 1, width: 76, scale: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 15, opacity: { duration: 0.2 } }}
            onClick={onBack}
            className="booking-back"
          >
            <ArrowLeft aria-hidden="true" size={16} />
            Back
          </motion.button>
        )}
        <motion.button
          type={step === 3 ? "submit" : "button"}
          onClick={step === 3 ? undefined : onContinue}
          disabled={!canContinue}
          animate={{ flex: isFirstStep ? 1 : "1 1 auto" }}
          className={cn("booking-submit", "booking-progress-continue")}
        >
          {step === 3 ? (
            <span className="booking-progress-finish">
              <CircleCheck aria-hidden="true" size={16} />
              Book the call
            </span>
          ) : (
            <>
              Continue <span aria-hidden="true">↗</span>
            </>
          )}
        </motion.button>
      </motion.div>
    </div>
  )
}
