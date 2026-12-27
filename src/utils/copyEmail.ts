type Notify = (notification: { title: string; message: string }) => void

export async function copyEmail(
	email: string,
	setCopied: (copied: boolean) => void,
	notify: Notify,
) {
	try {
		if (!navigator.clipboard) throw new Error("Clipboard unavailable")
		await navigator.clipboard.writeText(email)
		setCopied(true)
		window.setTimeout(() => setCopied(false), 2200)
		notify({
			title: "Email copied",
			message: `${email} is ready to paste into your email app.`,
		})
	} catch {
		notify({
			title: "Couldn’t copy email",
			message: `Copy ${email} from the address shown on the page.`,
		})
	}
}
