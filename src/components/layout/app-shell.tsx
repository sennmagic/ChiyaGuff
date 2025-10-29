"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { SidebarProvider } from "@/components/providers/sidebar-provider";

export function AppShell({ children }: { children: React.ReactNode }) {
	const pathname = usePathname();
	const isRoomPage = pathname?.startsWith("/rooms/") ?? false;

	return (
		<SidebarProvider initialOpen={!isRoomPage}>
			<div className="min-h-screen w-full bg-background text-foreground">
				<AppHeader />
				<div className="mx-auto flex max-w-7xl px-4">
					<AppSidebar collapsible />
					<main className="flex-1 py-6 lg:pl-6">{children}</main>
				</div>
			</div>
		</SidebarProvider>
	);
}


