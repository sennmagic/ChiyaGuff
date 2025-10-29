"use client";

import { Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function VoiceIndicator({ count }: { count: number }) {
	return (
		<Badge variant="secondary" className="gap-1">
			<Users className="h-3.5 w-3.5" />
			<span className="tabular-nums">{count}</span>
			<span className="hidden sm:inline"> in VC</span>
		</Badge>
	);
}


