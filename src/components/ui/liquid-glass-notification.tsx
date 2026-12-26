"use client"

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react"

type NotificationData = {
  id: number
  title: string
  message: string
}

type NotificationRequest = Pick<NotificationData, "title" | "message">
type NotificationContextValue = (notification: NotificationRequest) => void

const NotificationContext = createContext<NotificationContextValue | null>(null)

export function useLiquidNotification() {
  const notify = useContext(NotificationContext)
  if (!notify) throw new Error("useLiquidNotification must be used inside LiquidNotification")
  return notify
}

function BrandMark() {
  return (
    <svg className="notification-logo" viewBox="0 0 100 100" role="img" aria-label="Elsewhere Egypt">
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
  )
}

function NotificationCard({
  notification,
  duration,
  onDismiss,
}: {
  notification: NotificationData
  duration: number
  onDismiss: (id: number, element: HTMLElement | null) => void
}) {
  const elementRef = useRef<HTMLElement>(null)
  const [expanded, setExpanded] = useState(false)
  const pointerStart = useRef({ y: 0, time: 0 })
  const dragging = useRef(false)
  const swiped = useRef(false)

  useLayoutEffect(() => {
    const element = elementRef.current
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const animation = element.animate(
      [
        { transform: "translate3d(0,-150%,0) scale(.94)", opacity: 0, filter: "blur(10px)" },
        { transform: "translate3d(0,8px,0) scale(1.015)", opacity: 1, filter: "blur(0px)", offset: 0.68 },
        { transform: "translate3d(0,-3px,0) scale(.998)", opacity: 1, offset: 0.84 },
        { transform: "translate3d(0,0,0) scale(1)", opacity: 1, filter: "blur(0px)" },
      ],
      { duration: 850, fill: "both", easing: "cubic-bezier(.22,1,.36,1)" },
    )
    return () => animation.cancel()
  }, [])

  useLayoutEffect(() => {
    if (expanded) return
    const timer = window.setTimeout(() => onDismiss(notification.id, elementRef.current), duration)
    return () => window.clearTimeout(timer)
  }, [expanded, duration, notification.id, onDismiss])

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    pointerStart.current = { y: event.clientY, time: performance.now() }
    dragging.current = true
    swiped.current = false
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const element = elementRef.current
    if (!dragging.current || !element) return
    const delta = event.clientY - pointerStart.current.y
    if (delta < 0) {
      swiped.current = true
      element.style.transform = `translate3d(0,${delta}px,0)`
      element.style.opacity = String(Math.max(0.2, 1 + delta / 180))
    }
  }

  const handlePointerUp = (event: PointerEvent<HTMLElement>) => {
    const element = elementRef.current
    if (!dragging.current || !element) return
    dragging.current = false
    const delta = event.clientY - pointerStart.current.y
    const elapsed = Math.max(1, performance.now() - pointerStart.current.time)
    if (delta < -55 || delta / elapsed < -0.55) {
      swiped.current = true
      onDismiss(notification.id, element)
      return
    }
    element.style.transform = ""
    element.style.opacity = ""
    if (Math.abs(delta) > 8) swiped.current = true
  }

  const handleClick = () => {
    if (swiped.current) {
      swiped.current = false
      return
    }
    setExpanded((value) => !value)
  }

  return (
    <article
      ref={elementRef}
      className={`liquid-notification ${expanded ? "is-expanded" : ""}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-expanded={expanded}
      aria-label={`${notification.title}. ${expanded ? "Collapse notification" : "Expand notification"}`}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          handleClick()
        }
      }}
    >
      <div className="notification-main">
        <div className="notification-icon"><BrandMark /></div>
        <div className="notification-content">
          <div className="notification-topline">
            <span className="notification-app">Elsewhere Egypt</span>
            <span className="notification-time">Now</span>
          </div>
          <h3 className="notification-title">{notification.title}</h3>
          <p className="notification-message">{notification.message}</p>
        </div>
        <div className="notification-chevron" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </div>
      </div>
      <div className="notification-preview">
        <div className="notification-preview-inner">
          <div className="preview-divider" />
          <p>{notification.message}</p>
          <span>Click to collapse</span>
        </div>
      </div>
    </article>
  )
}

export function LiquidNotification({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<NotificationData[]>([])
  const nextId = useRef(0)
  const stackRef = useRef<HTMLDivElement>(null)
  const previousPositions = useRef(new Map<number, number>())
  const exiting = useRef(new Set<number>())

  const capturePositions = useCallback(() => {
    const elements = stackRef.current?.querySelectorAll<HTMLElement>("[data-notification-id]")
    if (!elements) return
    previousPositions.current = new Map(Array.from(elements, (element) => [Number(element.dataset.notificationId), element.getBoundingClientRect().top]))
  }, [])

  const notify = useCallback((notification: NotificationRequest) => {
    capturePositions()
    const item = { ...notification, id: ++nextId.current }
    setNotifications((current) => [item, ...current].slice(0, 3))
  }, [capturePositions])

  useLayoutEffect(() => {
    const elements = stackRef.current?.querySelectorAll<HTMLElement>("[data-notification-id]")
    elements?.forEach((element) => {
      const oldTop = previousPositions.current.get(Number(element.dataset.notificationId))
      if (oldTop === undefined) return
      const delta = oldTop - element.getBoundingClientRect().top
      if (Math.abs(delta) >= 1) element.animate([{ transform: `translateY(${delta}px)` }, { transform: "translateY(0)" }], { duration: 650, easing: "cubic-bezier(.22,1,.36,1)" })
    })
    previousPositions.current.clear()
  }, [notifications])

  const dismissNotification = useCallback((id: number, element: HTMLElement | null) => {
    if (exiting.current.has(id)) return
    exiting.current.add(id)
    const remove = () => {
      capturePositions()
      setNotifications((current) => current.filter((item) => item.id !== id))
      exiting.current.delete(id)
    }
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      remove()
      return
    }
    const animation = element.animate(
      [
        { transform: "translate3d(0,0,0) scale(1)", opacity: 1, filter: "blur(0px)", maxHeight: `${element.offsetHeight}px`, marginBottom: "0px" },
        { transform: "translate3d(0,-85px,0) scale(.96)", opacity: 0, filter: "blur(5px)", maxHeight: "0px", marginBottom: "-9px" },
      ],
      { duration: 420, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" },
    )
    animation.onfinish = remove
    animation.oncancel = () => exiting.current.delete(id)
  }, [capturePositions])

  return (
    <NotificationContext.Provider value={notify}>
      {children}
      <div ref={stackRef} className="notification-stack" aria-live="polite" aria-relevant="additions">
        {notifications.map((notification) => (
          <div className="notification-slot" key={notification.id} data-notification-id={notification.id}>
            <NotificationCard notification={notification} duration={5000} onDismiss={dismissNotification} />
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  )
}
