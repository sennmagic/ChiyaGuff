"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, TvMinimalPlay } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useSidebar } from "@/components/providers/sidebar-provider";

const navItems = [
	{ href: "/fyp", label: "FYP" },
	{ href: "/following", label: "Following" },
	{ href: "/explore", label: "Explore" },
];

export function AppHeader() {
	const pathname = usePathname();
	const { toggle } = useSidebar();

	return (
		<header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
			<div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4">
				<div className="flex items-center gap-2">
					<Button variant="ghost" size="icon" className="md:hidden" onClick={toggle} aria-label="Toggle sidebar">
						<Menu className="h-5 w-5" />
					</Button>
					<Link href="/fyp" className="flex items-center gap-2 font-semibold">
					<TvMinimalPlay className="h-5 w-5 text-primary" />
					<span className="text-base">ChiyaGuffTV</span>
					</Link>
				</div>
				<nav className="hidden md:flex items-center gap-1 pl-2">
					{navItems.map((item) => {
						const active = pathname?.startsWith(item.href);
						return (
							<Link key={item.href} href={item.href}>
								<Button variant={active ? "secondary" : "ghost"} size="sm">
									{item.label}
								</Button>
							</Link>
						);
					})}
				</nav>
				<div className="ml-auto flex items-center gap-2">
					<div className="hidden sm:flex items-center gap-2">
						<div className="relative">
							<Search className="pointer-events-none absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
							<Input className="pl-8 w-64" placeholder="Search rooms, people..." />
						</div>
					</div>
					<ThemeToggle />
					<Separator orientation="vertical" className="mx-1 h-6" />
					<div className="flex items-center gap-2">
						<Link href="/auth/sign-in">
							<Button size="sm" variant="outline">Sign in</Button>
						</Link>
						<Button size="sm" asChild>
							<Link href="/go-live">Go live</Link>
						</Button>
					</div>
				</div>
			</div>
		</header>
	);
}


