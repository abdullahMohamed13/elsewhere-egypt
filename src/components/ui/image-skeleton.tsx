import { cn } from "@/src/lib/utils";

export default function ImageSkeleton({ className }: { className?: string }) {
	return (
		<span
			className={cn("ovs-image-skeleton", className)}
			aria-hidden="true"
		/>
	);
}
