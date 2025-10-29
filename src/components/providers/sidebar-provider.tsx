"use client";

import * as React from "react";
import { createContext, useContext, useState } from "react";

type SidebarContextType = {
	isOpen: boolean;
	setIsOpen: (open: boolean) => void;
	toggle: () => void;
};

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export function SidebarProvider({ children, initialOpen = true }: { children: React.ReactNode; initialOpen?: boolean }) {
	const [isOpen, setIsOpen] = useState<boolean>(initialOpen);

	function toggle() {
		setIsOpen((prev) => !prev);
	}

	return (
		<SidebarContext.Provider value={{ isOpen, setIsOpen, toggle }}>
			{children}
		</SidebarContext.Provider>
	);
}

export function useSidebar() {
	const context = useContext(SidebarContext);
	if (context === undefined) {
		throw new Error("useSidebar must be used within SidebarProvider");
	}
	return context;
}
