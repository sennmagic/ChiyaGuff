"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useSidebar } from "@/components/providers/sidebar-provider";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

type Channel = { id: string; name: string; avatar?: string; viewers?: number; live?: boolean };

const LIVE: Channel[] = [
	{ id: "ravi", name: "Ravi", viewers: 122, live: true },
	{ id: "sarah", name: "Sarah", viewers: 48, live: true },
];

const FOLLOWING: Channel[] = [
	{ id: "luna", name: "Luna" },
	{ id: "mike", name: "Mike" },
];

const SUGGESTED: Channel[] = [
	{ id: "alex", name: "Alex" },
	{ id: "nora", name: "Nora" },
];

function ChannelItem({ c }: { c: Channel }) {
	return (
		<Link href={`/rooms/${c.id}`} className="flex items-center justify-between gap-2 rounded-md px-2 py-1.5 hover:bg-accent">
			<div className="flex items-center gap-2">
				<Avatar className="h-6 w-6">
					<AvatarImage src={c.avatar} />
					<AvatarFallback>{c.name.slice(0, 2).toUpperCase()}</AvatarFallback>
				</Avatar>
				<span className="text-sm truncate max-w-[140px]">{c.name}</span>
			</div>
			<div className="flex items-center gap-2">
				{c.live ? <Badge className="h-5 px-1.5">Live</Badge> : null}
				{typeof c.viewers === "number" ? (
					<Badge variant="secondary" className="h-5 px-1.5">{c.viewers}</Badge>
				) : null}
			</div>
		</Link>
	);
}

export function AppSidebar({ collapsible = false }: { collapsible?: boolean }) {
	const { isOpen, setIsOpen } = useSidebar();

	if (collapsible) {
		return (
			<AnimatePresence mode="wait">
				{isOpen && (
					<>
						{/* Overlay for mobile */}
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.2 }}
							className="fixed inset-0 z-40 bg-black/30 lg:hidden"
							onClick={() => setIsOpen(false)}
						/>
						<motion.aside
							initial={{ x: -280, opacity: 1 }}
							animate={{ x: 0, opacity: 1 }}
							exit={{ x: -280, opacity: 1 }}
							transition={{ duration: 0.2, ease: "easeInOut" }}
							className="fixed inset-y-14 left-0 z-50 w-64 overflow-hidden border-r bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 lg:static lg:inset-auto lg:z-auto lg:bg-background"
						>
							{/* Mobile close header */}
							<div className="flex items-center justify-end border-b p-2 lg:hidden">
								<Button variant="ghost" size="icon" aria-label="Close sidebar" onClick={() => setIsOpen(false)}>
									<X className="h-5 w-5" />
								</Button>
							</div>
							<ScrollArea className="h-[calc(100vh-56px)] px-3 py-3">
							<div className="space-y-4">
								<div>
									<div className="mb-2 px-2 text-xs font-medium text-muted-foreground">Live channels</div>
									<div className="space-y-1">
										{LIVE.map((c) => (
											<ChannelItem key={c.id} c={c} />
										))}
									</div>
								</div>
								<div>
									<div className="mb-2 px-2 text-xs font-medium text-muted-foreground">Following</div>
									<div className="space-y-1">
										{FOLLOWING.map((c) => (
											<ChannelItem key={c.id} c={c} />
										))}
									</div>
								</div>
								<div>
									<div className="mb-2 px-2 text-xs font-medium text-muted-foreground">Suggested</div>
									<div className="space-y-1">
										{SUGGESTED.map((c) => (
											<ChannelItem key={c.id} c={c} />
										))}
									</div>
								</div>
							</div>
						</ScrollArea>
						</motion.aside>
					</>
				)}
			</AnimatePresence>
		);
	}

	return (
		<aside className="hidden border-r bg-background lg:block lg:w-64">
			<ScrollArea className="h-[calc(100vh-56px)] px-3 py-3">
				<div className="space-y-4">
					<div>
						<div className="mb-2 px-2 text-xs font-medium text-muted-foreground">Live Guff</div>
						<div className="space-y-1">
							{LIVE.map((c) => (
								<ChannelItem key={c.id} c={c} />
							))}
						</div>
					</div>
					<div>
						<div className="mb-2 px-2 text-xs font-medium text-muted-foreground">Following Guffs</div>
						<div className="space-y-1">
							{FOLLOWING.map((c) => (
								<ChannelItem key={c.id} c={c} />
							))}
						</div>
					</div>
					<div>
						<div className="mb-2 px-2 text-xs font-medium text-muted-foreground">Suggested Guffs</div>
						<div className="space-y-1">
							{SUGGESTED.map((c) => (
								<ChannelItem key={c.id} c={c} />
							))}
						</div>
					</div>
				</div>
			</ScrollArea>
		</aside>
	);
}


