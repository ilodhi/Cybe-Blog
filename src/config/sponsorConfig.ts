import type { SponsorConfig } from "../types/config";

export const sponsorConfig: SponsorConfig = {
	// 页面标题，如果留空则使用 i18n 中的翻译
	title: "",

	// 页面描述文本，如果留空则使用 i18n 中的翻译
	description: "",

	// Sponsorship usage statement
	usage:
		"Your support helps cover server costs, lab subscriptions, and certifications, and keeps me creating content.",

	// Whether to show the sponsors list
	showSponsorsList: true,

	// Whether to show comments (enable the comment system in commentConfig.ts first)
	showComment: true,

	// Whether to show the sponsor button at the bottom of posts
	showButtonInPost: true,

	// Sponsorship methods
	methods: [
		{
			name: "Ko-fi",
			icon: "simple-icons:kofi",
			qrCode: "",
			link: "https://ko-fi.com/",
			description: "Buy me a coffee on Ko-fi",
			enabled: true,
		},
		{
			name: "GitHub Sponsors",
			icon: "fa7-brands:github",
			qrCode: "",
			link: "https://github.com/sponsors/",
			description: "Support me on GitHub Sponsors",
			enabled: true,
		},
	],

	// Sponsors list (optional)
	sponsors: [],
};
