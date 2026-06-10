import type { AnnouncementConfig } from "../types/config";

export const announcementConfig: AnnouncementConfig = {
	// Announcement title
	title: "Announcement",

	// Announcement content
	content:
		"Welcome to my blog! I'm documenting my journey toward becoming a junior penetration tester.",

	// Whether users can close the announcement
	closable: true,

	link: {
		// Enable link
		enable: true,
		// Link text
		text: "Learn more",
		// Link URL
		url: "/about/",
		// Internal link
		external: false,
	},
};
