"use client";

import * as React from "react";

import { NavChats } from "@/components/nav-chats";
import { Sidebar, SidebarContent, SidebarRail } from "@/components/ui/sidebar";

// This is sample data.
const data = {
	chats: [
		{
			name: "User 1",
			url: "#",
			emoji: "👤",
		},
	],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
	return (
		<Sidebar className="border-r-0" {...props}>
			<SidebarContent>
				<NavChats chats={data.chats} />
			</SidebarContent>
		</Sidebar>
	);
}
