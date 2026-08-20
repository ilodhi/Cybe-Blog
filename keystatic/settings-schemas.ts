import { fields, singleton } from "@keystatic/core";

const yamlFormat = "yaml" as const;

// ── Shared options & helpers ───────────────────────────────────────────────

const deviceOptions = [
	{ label: "Mobile", value: "mobile" },
	{ label: "Tablet", value: "tablet" },
	{ label: "Desktop", value: "desktop" },
] as const;

const widgetTypeOptions = [
	{ label: "Profile", value: "profile" },
	{ label: "Announcement", value: "announcement" },
	{ label: "Categories", value: "categories" },
	{ label: "Tags", value: "tags" },
	{ label: "Table of Contents", value: "sidebarToc" },
	{ label: "Advertisement", value: "advertisement" },
	{ label: "Stats", value: "stats" },
	{ label: "Calendar", value: "calendar" },
	{ label: "Music", value: "music" },
] as const;

const txt = (label: string, opts?: { multiline?: boolean; defaultValue?: string }) =>
	fields.text({ label, multiline: opts?.multiline, defaultValue: opts?.defaultValue });
const cb = (label: string, defaultValue = false) => fields.checkbox({ label, defaultValue });
const sel = <T extends string>(
	label: string,
	options: { label: string; value: T }[],
	defaultValue?: T,
) =>
	fields.select({
		label,
		options,
		...(defaultValue !== undefined ? { defaultValue } : {}),
	});
const num = (label: string, defaultValue: number) => fields.number({ label, defaultValue });
const int = (label: string, defaultValue: number) => fields.integer({ label, defaultValue });
const strArr = (label: string, item = "Item") =>
	fields.array(fields.text({ label: item }), { label, itemLabel: (p) => p.value || item });

const desktopMobileBool = fields.object({ desktop: cb("Desktop", true), mobile: cb("Mobile", true) });

const sidebarResponsive = fields.object({
	hidden: fields.array(
		fields.select({
			label: "Device",
			options: [...deviceOptions],
			defaultValue: "desktop",
		}),
		{
		label: "Hidden on devices",
		itemLabel: (p) => p.value || "Device",
	},
	),
	collapseThreshold: fields.integer({ label: "Collapse threshold" }),
	showHeatmap: fields.checkbox({ label: "Show heatmap (calendar)" }),
});

const sidebarComponent = fields.object({
	type: fields.select({
		label: "Component type",
		options: [...widgetTypeOptions],
		defaultValue: "profile",
	}),
	enable: fields.checkbox({ label: "Enabled", defaultValue: true }),
	position: fields.select({
		label: "Position",
		options: [
			{ label: "Top", value: "top" },
			{ label: "Sticky", value: "sticky" },
		],
		defaultValue: "top",
	}),
	configId: fields.text({ label: "Ad config ID", description: 'e.g. "ad1" or "ad2".' }),
	showOnPostPage: fields.checkbox({ label: "Show on post page", defaultValue: true }),
	showOnNonPostPage: fields.checkbox({ label: "Show on non-post pages" }),
	responsive: sidebarResponsive,
});

const mobileSidebarComponent = fields.object({
	type: fields.select({
		label: "Component type",
		options: [...widgetTypeOptions],
		defaultValue: "profile",
	}),
	enable: fields.checkbox({ label: "Enabled", defaultValue: true }),
	configId: fields.text({ label: "Ad config ID" }),
	showOnPostPage: fields.checkbox({ label: "Show on post page", defaultValue: true }),
	showOnNonPostPage: fields.checkbox({ label: "Show on non-post pages" }),
	responsive: sidebarResponsive,
});

const navLinkChild = fields.object({
	name: txt("Name"),
	url: txt("URL"),
	icon: txt("Icon (Iconify)"),
	external: fields.checkbox({ label: "External link", defaultValue: false }),
});

const navLink = fields.object({
	name: txt("Name"),
	url: txt("URL"),
	icon: txt("Icon (Iconify)"),
	external: fields.checkbox({ label: "External link", defaultValue: false }),
	children: fields.array(navLinkChild, {
		label: "Submenu items",
		itemLabel: (p) => p.fields.name.value || "Link",
	}),
});

const profileLink = fields.object({
	name: txt("Name"),
	icon: txt("Icon (Iconify)"),
	url: txt("URL"),
	showName: fields.checkbox({ label: "Show name", defaultValue: false }),
});

const faviconItem = fields.object({
	src: txt("Source path"),
	theme: fields.select({
		label: "Theme",
		options: [
			{ label: "Any", value: "" },
			{ label: "Light", value: "light" },
			{ label: "Dark", value: "dark" },
		],
		defaultValue: "",
	}),
	sizes: txt("Sizes attribute"),
});

const friendLink = fields.object({
	title: txt("Title"),
	imgurl: fields.url({ label: "Avatar URL" }),
	desc: txt("Description", { multiline: true }),
	siteurl: fields.url({ label: "Site URL" }),
	tags: strArr("Tags", "Tag"),
	weight: fields.integer({ label: "Weight (higher = first)" }),
	enabled: fields.checkbox({ label: "Enabled", defaultValue: true }),
});

const galleryAlbum = fields.object({
	id: txt("ID (URL slug)"),
	name: txt("Album name"),
	description: txt("Description", { multiline: true }),
	location: txt("Location"),
	date: fields.date({ label: "Date" }),
	tags: strArr("Tags", "Tag"),
	cover: txt("Cover image"),
	password: txt("Password (encrypted album)"),
	passwordHint: txt("Password hint"),
});

const adImage = fields.object({
	src: txt("Image source"),
	alt: txt("Alt text"),
	link: txt("Link URL"),
	external: fields.checkbox({ label: "External link", defaultValue: false }),
});

const adLink = fields.object({
	text: txt("Link text"),
	url: txt("URL"),
	external: fields.checkbox({ label: "External link", defaultValue: false }),
});

const adPadding = fields.object({
	top: txt("Top"),
	right: txt("Right"),
	bottom: txt("Bottom"),
	left: txt("Left"),
	all: txt("All sides (overrides individual)"),
});

const adConfig = fields.object({
	title: txt("Title"),
	content: txt("Content", { multiline: true }),
	image: adImage,
	link: adLink,
	padding: adPadding,
	closable: fields.checkbox({ label: "Closable", defaultValue: true }),
	displayCount: fields.integer({ label: "Display count (-1 = unlimited)", defaultValue: -1 }),
	expireDate: fields.date({ label: "Expire date" }),
});

const sponsorMethod = fields.object({
	name: txt("Name"),
	icon: txt("Icon (Iconify)"),
	qrCode: txt("QR code image path"),
	link: fields.url({ label: "Payment link" }),
	description: txt("Description", { multiline: true }),
	enabled: fields.checkbox({ label: "Enabled", defaultValue: true }),
});

const sponsorItem = fields.object({
	name: txt("Name"),
	avatar: txt("Avatar path or URL"),
	amount: txt("Amount"),
	date: fields.date({ label: "Date" }),
});

const localTrack = fields.object({
	name: txt("Track name"),
	artist: txt("Artist"),
	url: txt("Audio file path (public/)"),
	cover: txt("Cover image path"),
	lrc: fields.text({ label: "Lyrics (LRC format)", multiline: true }),
});

const live2dModel = fields.object({
	path: txt("Model JSON path or URL"),
	volume: fields.number({ label: "Volume", defaultValue: 0 }),
	scale: fields.number({ label: "Scale", defaultValue: 1 }),
	x: fields.number({ label: "X offset", defaultValue: 0 }),
	y: fields.number({ label: "Y offset", defaultValue: 0 }),
});

const live2dMenuItem = fields.object({
	icon: txt("Icon (Iconify)"),
	label: txt("Label"),
	action: txt("Action key"),
});

const minMax = (minDef: number, maxDef: number) =>
	fields.object({ min: num("Min", minDef), max: num("Max", maxDef) });

const yamlSingleton = (
	label: string,
	path: string,
	schema: Parameters<typeof singleton>[0]["schema"],
) => singleton({ label, path, format: yamlFormat, schema });

// ── Per-settings schemas ───────────────────────────────────────────────────

const siteSchema = {
	title: txt("Site title"),
	subtitle: txt("Subtitle"),
	site_url: fields.url({ label: "Site URL" }),
	description: txt("Description", { multiline: true }),
	keywords: strArr("Keywords", "Keyword"),
	lang: fields.select({
		label: "Language",
		options: [
			{ label: "English", value: "en" },
			{ label: "简体中文", value: "zh_CN" },
			{ label: "繁體中文", value: "zh_TW" },
			{ label: "Русский", value: "ru" },
		],
		defaultValue: "en",
	}),
	themeColor: fields.object({
		hue: fields.integer({ label: "Hue (0–360)", defaultValue: 165 }),
		fixed: fields.checkbox({ label: "Fixed theme color", defaultValue: false }),
		defaultMode: fields.select({
			label: "Default color mode",
			options: [
				{ label: "System", value: "system" },
				{ label: "Light", value: "light" },
				{ label: "Dark", value: "dark" },
			],
			defaultValue: "system",
		}),
	}),
	pageWidth: fields.integer({ label: "Page width (rem)", defaultValue: 100 }),
	card: fields.object({
		border: fields.checkbox({ label: "Card border & shadow", defaultValue: true }),
		followTheme: fields.checkbox({ label: "Follow theme hue", defaultValue: false }),
	}),
	favicon: fields.array(faviconItem, {
		label: "Favicons",
		itemLabel: (p) => p.fields.src.value || "Favicon",
	}),
	navbar: fields.object({
		logo: fields.object({
			type: fields.select({
				label: "Logo type",
				options: [
					{ label: "Icon", value: "icon" },
					{ label: "Image", value: "image" },
					{ label: "URL", value: "url" },
				],
				defaultValue: "image",
			}),
			value: txt("Logo value"),
			alt: txt("Alt text"),
		}),
		title: txt("Navbar title"),
		widthFull: fields.checkbox({ label: "Full-width navbar", defaultValue: false }),
		menuAlign: fields.select({
			label: "Menu alignment",
			options: [
				{ label: "Left", value: "left" },
				{ label: "Center", value: "center" },
			],
			defaultValue: "center",
		}),
		followTheme: fields.checkbox({ label: "Follow theme hue", defaultValue: false }),
		stickyNavbar: fields.checkbox({ label: "Sticky navbar", defaultValue: true }),
	}),
	siteStartDate: fields.date({ label: "Site start date" }),
	timezone: txt("Timezone (IANA)", { defaultValue: "Asia/Shanghai" }),
	rehypeCallouts: fields.object({
		theme: fields.select({
			label: "Callout theme",
			options: [
				{ label: "GitHub", value: "github" },
				{ label: "Obsidian", value: "obsidian" },
				{ label: "VitePress", value: "vitepress" },
			],
			defaultValue: "github",
		}),
	}),
	showLastModified: fields.checkbox({ label: "Show last modified", defaultValue: true }),
	outdatedThreshold: fields.integer({ label: "Outdated threshold (days)", defaultValue: 30 }),
	sharePoster: fields.checkbox({ label: "Share poster button", defaultValue: true }),
	generateOgImages: fields.checkbox({ label: "Generate OG images", defaultValue: false }),
	bangumi: fields.object({
		userId: txt("Bangumi user ID"),
		mode: fields.select({
			label: "Data mode",
			options: [
				{ label: "Static (build time)", value: "static" },
				{ label: "Dynamic (client)", value: "dynamic" },
			],
			defaultValue: "dynamic",
		}),
		apiUrl: fields.url({ label: "API URL" }),
		subjectBaseUrl: fields.url({ label: "Subject base URL" }),
		categoryOrder: fields.array(
			fields.select({
				label: "Category",
				options: [
					{ label: "Anime", value: "anime" },
					{ label: "Game", value: "game" },
					{ label: "Book", value: "book" },
					{ label: "Music", value: "music" },
					{ label: "Real", value: "real" },
				],
				defaultValue: "anime",
			}),
			{ label: "Category order", itemLabel: (p) => p.value || "Category" },
		),
	}),
	pages: fields.object({
		friends: fields.checkbox({ label: "Friends page", defaultValue: true }),
		sponsor: fields.checkbox({ label: "Sponsor page", defaultValue: true }),
		guestbook: fields.checkbox({ label: "Guestbook page", defaultValue: true }),
		bangumi: fields.checkbox({ label: "Bangumi page", defaultValue: true }),
		gallery: fields.checkbox({ label: "Gallery page", defaultValue: true }),
	}),
	categoryBar: fields.checkbox({ label: "Category bar", defaultValue: true }),
	postListLayout: fields.object({
		defaultMode: fields.select({
			label: "Default layout",
			options: [
				{ label: "List", value: "list" },
				{ label: "Grid", value: "grid" },
			],
			defaultValue: "list",
		}),
		mobileDefaultMode: fields.select({
			label: "Mobile default layout",
			options: [
				{ label: "List", value: "list" },
				{ label: "Grid", value: "grid" },
			],
			defaultValue: "list",
		}),
		showTags: fields.checkbox({ label: "Show tags in list", defaultValue: true }),
		descriptionLines: fields.integer({ label: "Description lines (0 = no limit)", defaultValue: 2 }),
		allowSwitch: fields.checkbox({ label: "Allow layout switch", defaultValue: true }),
		grid: fields.object({
			masonry: fields.checkbox({ label: "Masonry layout", defaultValue: false }),
			columnWidth: fields.integer({ label: "Column width (px)", defaultValue: 320 }),
		}),
	}),
	pagination: fields.object({
		postsPerPage: fields.integer({ label: "Posts per page", defaultValue: 10 }),
	}),
	analytics: fields.object({
		googleAnalyticsId: txt("Google Analytics ID"),
		microsoftClarityId: txt("Microsoft Clarity ID"),
		umamiAnalytics: fields.object({
			websiteId: txt("Website ID"),
			scriptUrl: fields.url({ label: "Script URL" }),
			replaysScriptUrl: fields.url({ label: "Replays script URL" }),
			trackOutboundLinks: fields.checkbox({ label: "Track outbound links", defaultValue: true }),
			collectWebVitals: fields.checkbox({ label: "Collect web vitals", defaultValue: false }),
			replays: fields.object({
				enabled: fields.checkbox({ label: "Enabled", defaultValue: false }),
				sampleRate: fields.number({ label: "Sample rate (0–1)", defaultValue: 0.15 }),
				maskLevel: fields.select({
					label: "Mask level",
					options: [
						{ label: "Moderate", value: "moderate" },
						{ label: "Strict", value: "strict" },
					],
					defaultValue: "moderate",
				}),
				maxDuration: fields.integer({ label: "Max duration (ms)", defaultValue: 300000 }),
				blockSelector: txt("Block selector (CSS)"),
			}),
		}),
		la51Analytics: fields.object({
			Id: txt("51.la ID"),
			sdkUrl: txt("SDK URL"),
			ck: txt("CK (data separation)"),
			autoTrack: fields.checkbox({ label: "Auto track events", defaultValue: false }),
			hashMode: fields.checkbox({ label: "Hash mode (SPA)", defaultValue: false }),
			screenRecord: fields.checkbox({ label: "Screen recording", defaultValue: true }),
		}),
	}),
	imageOptimization: fields.object({
		formats: fields.select({
			label: "Output format",
			options: [
				{ label: "AVIF", value: "avif" },
				{ label: "WebP", value: "webp" },
				{ label: "Both", value: "both" },
			],
			defaultValue: "webp",
		}),
		quality: fields.integer({ label: "Quality (1–100)", defaultValue: 85 }),
		noReferrerDomains: strArr("No-referrer domains", "Domain"),
	}),
};

const profileSchema = {
	avatar: txt("Avatar path"),
	name: txt("Display name"),
	bio: txt("Bio", { multiline: true }),
	links: fields.array(profileLink, {
		label: "Social links",
		itemLabel: (p) => p.fields.name.value || "Link",
	}),
};

const announcementSchema = {
	title: txt("Title"),
	content: txt("Content", { multiline: true }),
	icon: txt("Icon (Iconify)"),
	type: fields.select({
		label: "Type",
		options: [
			{ label: "Info", value: "info" },
			{ label: "Warning", value: "warning" },
			{ label: "Success", value: "success" },
			{ label: "Error", value: "error" },
		],
		defaultValue: "info",
	}),
	closable: fields.checkbox({ label: "Closable", defaultValue: true }),
	link: fields.object({
		enable: fields.checkbox({ label: "Enable link", defaultValue: false }),
		text: txt("Link text"),
		url: txt("Link URL"),
		external: fields.checkbox({ label: "External link", defaultValue: false }),
	}),
};

const wallpaperSchema = {
	mode: fields.select({
		label: "Wallpaper mode",
		options: [
			{ label: "Banner", value: "banner" },
			{ label: "Fullscreen", value: "fullscreen" },
			{ label: "Overlay", value: "overlay" },
			{ label: "None", value: "none" },
		],
		defaultValue: "banner",
	}),
	switchable: fields.checkbox({ label: "User can switch mode", defaultValue: true }),
	src: fields.object({
		desktop: strArr("Desktop images", "Image path"),
		mobile: strArr("Mobile images", "Image path"),
	}),
	common: fields.object({
		dimOpacity: fields.number({ label: "Text dim opacity (0–1)", defaultValue: 0.2 }),
		homeText: fields.object({
			enable: fields.checkbox({ label: "Show home text", defaultValue: true }),
			switchable: fields.checkbox({ label: "User can toggle", defaultValue: true }),
			title: txt("Title"),
			subtitle: strArr("Subtitle lines", "Line"),
			titleSize: txt("Title size", { defaultValue: "3.8rem" }),
			subtitleSize: txt("Subtitle size", { defaultValue: "1.5rem" }),
			typewriter: fields.object({
				enable: fields.checkbox({ label: "Typewriter effect", defaultValue: true }),
				speed: fields.integer({ label: "Type speed (ms)", defaultValue: 100 }),
				deleteSpeed: fields.integer({ label: "Delete speed (ms)", defaultValue: 50 }),
				pauseTime: fields.integer({ label: "Pause time (ms)", defaultValue: 2000 }),
			}),
		}),
		navbar: fields.object({
			transparentMode: fields.select({
				label: "Transparent mode",
				options: [
					{ label: "Semi", value: "semi" },
					{ label: "Full", value: "full" },
					{ label: "Semi-full", value: "semifull" },
				],
				defaultValue: "semi",
			}),
			enableBlur: fields.checkbox({ label: "Enable blur", defaultValue: true }),
			blur: fields.integer({ label: "Blur amount", defaultValue: 5 }),
		}),
		waves: fields.object({
			enable: desktopMobileBool,
			switchable: fields.checkbox({ label: "User can toggle", defaultValue: true }),
		}),
		gradient: fields.object({
			enable: desktopMobileBool,
			height: txt("Gradient height", { defaultValue: "15vh" }),
			switchable: fields.checkbox({ label: "User can toggle", defaultValue: true }),
		}),
	}),
	banner: fields.object({
		position: txt("Object position", { defaultValue: "center" }),
		carousel: fields.object({
			enable: fields.checkbox({ label: "Enable carousel", defaultValue: false }),
			interval: fields.integer({ label: "Interval (ms)", defaultValue: 5000 }),
			switchable: fields.checkbox({ label: "User can toggle", defaultValue: false }),
		}),
	}),
	overlay: fields.object({
		switchable: fields.object({
			opacity: fields.checkbox({ label: "Opacity toggle", defaultValue: true }),
			blur: fields.checkbox({ label: "Blur toggle", defaultValue: true }),
			cardOpacity: fields.checkbox({ label: "Card opacity toggle", defaultValue: true }),
		}),
		zIndex: fields.integer({ label: "Z-index", defaultValue: -1 }),
		opacity: fields.number({ label: "Opacity (0–1)", defaultValue: 0.8 }),
		blur: fields.integer({ label: "Blur (px)", defaultValue: 10 }),
		cardOpacity: fields.number({ label: "Card opacity (0–1)", defaultValue: 0.5 }),
	}),
	fullscreen: fields.object({
		position: txt("Object position", { defaultValue: "center" }),
	}),
};

const commentSchema = {
	type: fields.select({
		label: "Comment system",
		options: [
			{ label: "None", value: "none" },
			{ label: "Twikoo", value: "twikoo" },
			{ label: "Waline", value: "waline" },
			{ label: "Artalk", value: "artalk" },
			{ label: "Giscus", value: "giscus" },
			{ label: "Disqus", value: "disqus" },
		],
		defaultValue: "none",
	}),
	twikoo: fields.object({
		envId: txt("Environment ID / URL"),
		region: txt("Region"),
		lang: txt("Language", { defaultValue: "zh-CN" }),
		visitorCount: fields.checkbox({ label: "Visitor count", defaultValue: true }),
		jsUrl: fields.url({ label: "JS URL" }),
		cssUrl: txt("Custom CSS URL"),
	}),
	waline: fields.object({
		serverURL: fields.url({ label: "Server URL" }),
		lang: txt("Language", { defaultValue: "zh-CN" }),
		emoji: fields.array(fields.url({ label: "Emoji CDN URL" }), {
			label: "Emoji sets",
			itemLabel: (p) => p.value || "Emoji",
		}),
		login: fields.select({
			label: "Login mode",
			options: [
				{ label: "Enable", value: "enable" },
				{ label: "Force", value: "force" },
				{ label: "Disable", value: "disable" },
			],
			defaultValue: "enable",
		}),
		visitorCount: fields.checkbox({ label: "Visitor count", defaultValue: true }),
	}),
	artalk: fields.object({
		server: fields.url({ label: "Server URL" }),
		locale: txt("Locale", { defaultValue: "zh-CN" }),
		visitorCount: fields.checkbox({ label: "Visitor count", defaultValue: true }),
	}),
	giscus: fields.object({
		repo: txt("GitHub repo (owner/name)"),
		repoId: txt("Repo ID"),
		category: txt("Category name"),
		categoryId: txt("Category ID"),
		mapping: txt("Mapping", { defaultValue: "title" }),
		strict: txt("Strict", { defaultValue: "0" }),
		reactionsEnabled: txt("Reactions enabled", { defaultValue: "1" }),
		emitMetadata: txt("Emit metadata", { defaultValue: "1" }),
		inputPosition: txt("Input position", { defaultValue: "top" }),
		lang: txt("Language", { defaultValue: "zh-CN" }),
		loading: txt("Loading", { defaultValue: "lazy" }),
	}),
	disqus: fields.object({ shortname: txt("Shortname") }),
};

const footerSchema = {
	enable: fields.checkbox({ label: "Enable custom HTML", defaultValue: false }),
	customHtml: fields.text({ label: "Custom HTML", multiline: true }),
};

const fontSchema = {
	enable: fields.checkbox({ label: "Enable custom fonts", defaultValue: false }),
	preload: fields.checkbox({ label: "Preload fonts", defaultValue: true }),
	selected: strArr("Selected fonts", "Font ID"),
};

const effectsSchema = {
	enable: fields.checkbox({ label: "Enable sakura", defaultValue: false }),
	switchable: fields.checkbox({ label: "User can toggle", defaultValue: true }),
	sakuraNum: fields.integer({ label: "Sakura count", defaultValue: 21 }),
	limitTimes: fields.integer({ label: "Limit times (-1 = infinite)", defaultValue: -1 }),
	size: minMax(0.5, 1.1),
	opacity: minMax(0.3, 0.9),
	speed: fields.object({
		horizontal: minMax(-1.7, -1.2),
		vertical: minMax(1.5, 2.2),
		rotation: num("Rotation", 0.03),
		fadeSpeed: num("Fade speed", 0.03),
	}),
	zIndex: int("Z-index", 100),
};

const sponsorSchema = {
	title: txt("Page title"),
	description: txt("Description", { multiline: true }),
	usage: txt("Usage text", { multiline: true }),
	showSponsorsList: fields.checkbox({ label: "Show sponsors list", defaultValue: true }),
	showComment: fields.checkbox({ label: "Show comments", defaultValue: true }),
	showButtonInPost: fields.checkbox({ label: "Show button in posts", defaultValue: true }),
	methods: fields.array(sponsorMethod, {
		label: "Payment methods",
		itemLabel: (p) => p.fields.name.value || "Method",
	}),
	sponsors: fields.array(sponsorItem, {
		label: "Sponsors list",
		itemLabel: (p) => p.fields.name.value || "Sponsor",
	}),
};

const adsSchema = { ad1: adConfig, ad2: adConfig };

const coverImageSchema = {
	enableInPost: fields.checkbox({ label: "Show cover in posts", defaultValue: true }),
	randomCoverImage: fields.object({
		enable: fields.checkbox({ label: "Enable random cover", defaultValue: false }),
		apis: fields.array(fields.url({ label: "API URL" }), {
			label: "Random image APIs",
			itemLabel: (p) => p.value || "API",
		}),
		fallback: txt("Fallback image path"),
		showLoading: fields.checkbox({ label: "Show loading", defaultValue: false }),
	}),
};

const licenseSchema = {
	enable: fields.checkbox({ label: "Enable license", defaultValue: true }),
	name: txt("License name"),
	url: fields.url({ label: "License URL" }),
};

const expressiveCodeSchema = {
	darkTheme: txt("Dark theme", { defaultValue: "one-dark-pro" }),
	lightTheme: txt("Light theme", { defaultValue: "one-light" }),
	pluginCollapsible: fields.object({
		enable: fields.checkbox({ label: "Enable collapsible", defaultValue: true }),
		lineThreshold: fields.integer({ label: "Line threshold", defaultValue: 15 }),
		previewLines: fields.integer({ label: "Preview lines", defaultValue: 8 }),
		defaultCollapsed: fields.checkbox({ label: "Default collapsed", defaultValue: true }),
	}),
	pluginLanguageBadge: fields.object({
		enable: fields.checkbox({ label: "Enable language badge", defaultValue: false }),
	}),
};

const sidebarSchema = {
	enable: fields.checkbox({ label: "Enable sidebar", defaultValue: true }),
	position: fields.select({
		label: "Position",
		options: [
			{ label: "Left", value: "left" },
			{ label: "Right", value: "right" },
			{ label: "Both", value: "both" },
		],
		defaultValue: "both",
	}),
	tabletSidebar: fields.select({
		label: "Tablet sidebar (when both)",
		options: [
			{ label: "Left", value: "left" },
			{ label: "Right", value: "right" },
		],
		defaultValue: "left",
	}),
	showBothSidebarsOnPostPage: fields.checkbox({
		label: "Both sidebars on post page",
		defaultValue: true,
	}),
	leftComponents: fields.array(sidebarComponent, {
		label: "Left components",
		itemLabel: (p) => p.fields.type.value || "Component",
	}),
	rightComponents: fields.array(sidebarComponent, {
		label: "Right components",
		itemLabel: (p) => p.fields.type.value || "Component",
	}),
	mobileBottomComponents: fields.array(mobileSidebarComponent, {
		label: "Mobile bottom components",
		itemLabel: (p) => p.fields.type.value || "Component",
	}),
};

const navigationSchema = {
	search: fields.object({
		method: fields.integer({ label: "Search method (0 = Pagefind)", defaultValue: 0 }),
	}),
	links: fields.array(navLink, {
		label: "Nav links",
		itemLabel: (p) => p.fields.name.value || "Link",
	}),
};

const gallerySchema = {
	albums: fields.array(galleryAlbum, {
		label: "Albums",
		itemLabel: (p) => p.fields.name.value || "Album",
	}),
	columnWidth: fields.integer({ label: "Column width (px)", defaultValue: 240 }),
};

const friendsSchema = {
	page: fields.object({
		title: txt("Page title"),
		description: txt("Page description", { multiline: true }),
		showCustomContent: fields.checkbox({
			label: "Show custom content (friends.mdx)",
			defaultValue: true,
		}),
		showComment: fields.checkbox({ label: "Show comments", defaultValue: true }),
		randomizeSort: fields.checkbox({ label: "Randomize sort order", defaultValue: false }),
	}),
	links: fields.array(friendLink, {
		label: "Friend links",
		itemLabel: (p) => p.fields.title.value || "Friend",
	}),
	siteCard: fields.object({
		name: txt("Site name"),
		desc: txt("Description", { multiline: true }),
		url: fields.url({ label: "Site URL" }),
		avatar: fields.url({ label: "Avatar URL" }),
		email: txt("Email"),
	}),
	notes: fields.array(
		fields.object({ title: txt("Title"), content: txt("Content", { multiline: true }) }),
		{ label: "Notes", itemLabel: (p) => p.fields.title.value || "Note" },
	),
};

const musicSchema = {
	showInNavbar: fields.checkbox({ label: "Show in navbar", defaultValue: true }),
	mode: fields.select({
		label: "Mode",
		options: [
			{ label: "Meting API", value: "meting" },
			{ label: "Local playlist", value: "local" },
		],
		defaultValue: "local",
	}),
	volume: fields.number({ label: "Volume (0–1)", defaultValue: 0.7 }),
	playMode: fields.select({
		label: "Play mode",
		options: [
			{ label: "List loop", value: "list" },
			{ label: "Single loop", value: "one" },
			{ label: "Random", value: "random" },
		],
		defaultValue: "list",
	}),
	showLyrics: fields.checkbox({ label: "Show lyrics", defaultValue: true }),
	meting: fields.object({
		api: fields.url({ label: "API URL" }),
		server: fields.select({
			label: "Music server",
			options: [
				{ label: "Netease", value: "netease" },
				{ label: "Tencent", value: "tencent" },
				{ label: "Kugou", value: "kugou" },
				{ label: "Xiami", value: "xiami" },
				{ label: "Baidu", value: "baidu" },
			],
			defaultValue: "netease",
		}),
		type: fields.select({
			label: "Type",
			options: [
				{ label: "Song", value: "song" },
				{ label: "Playlist", value: "playlist" },
				{ label: "Album", value: "album" },
				{ label: "Search", value: "search" },
				{ label: "Artist", value: "artist" },
			],
			defaultValue: "playlist",
		}),
		id: txt("ID or search keyword"),
		auth: txt("Auth token"),
		fallbackApis: fields.array(fields.url({ label: "API URL" }), {
			label: "Fallback APIs",
			itemLabel: (p) => p.value || "API",
		}),
	}),
	local: fields.object({
		playlist: fields.array(localTrack, {
			label: "Local playlist",
			itemLabel: (p) => p.fields.name.value || "Track",
		}),
	}),
};

const pioSpineSchema = {
	enable: fields.checkbox({ label: "Enable Spine widget", defaultValue: false }),
	model: fields.object({
		path: txt("Model JSON path"),
		scale: fields.number({ label: "Scale", defaultValue: 1 }),
		x: fields.number({ label: "X offset", defaultValue: 0 }),
		y: fields.number({ label: "Y offset", defaultValue: 0 }),
	}),
	position: fields.object({
		corner: fields.select({
			label: "Corner",
			options: [
				{ label: "Bottom left", value: "bottom-left" },
				{ label: "Bottom right", value: "bottom-right" },
				{ label: "Top left", value: "top-left" },
				{ label: "Top right", value: "top-right" },
			],
			defaultValue: "bottom-left",
		}),
		offsetX: fields.number({ label: "Offset X (px)", defaultValue: 0 }),
		offsetY: fields.number({ label: "Offset Y (px)", defaultValue: 0 }),
	}),
	size: fields.object({
		width: fields.integer({ label: "Width (px)", defaultValue: 135 }),
		height: fields.integer({ label: "Height (px)", defaultValue: 165 }),
	}),
	interactive: fields.object({
		enabled: fields.checkbox({ label: "Interactive", defaultValue: true }),
		clickAnimations: strArr("Click animations", "Animation"),
		clickMessages: strArr("Click messages", "Message"),
		messageDisplayTime: fields.integer({ label: "Message display time (ms)", defaultValue: 3000 }),
		idleAnimations: strArr("Idle animations", "Animation"),
		idleInterval: fields.integer({ label: "Idle interval (ms)", defaultValue: 8000 }),
	}),
	responsive: fields.object({
		hideOnMobile: fields.checkbox({ label: "Hide on mobile", defaultValue: true }),
		mobileBreakpoint: fields.integer({ label: "Mobile breakpoint (px)", defaultValue: 768 }),
	}),
	zIndex: fields.integer({ label: "Z-index", defaultValue: 1000 }),
	opacity: fields.number({ label: "Opacity (0–1)", defaultValue: 1 }),
};

const pioLive2dSchema = {
	enable: fields.checkbox({ label: "Enable Live2D widget", defaultValue: false }),
	model: fields.array(live2dModel, {
		label: "Models",
		itemLabel: (p) => p.fields.path.value || "Model",
	}),
	position: fields.select({
		label: "Position",
		options: [
			{ label: "Bottom left", value: "bottom-left" },
			{ label: "Bottom right", value: "bottom-right" },
		],
		defaultValue: "bottom-left",
	}),
	size: fields.object({
		width: fields.integer({ label: "Width (px)", defaultValue: 200 }),
		height: fields.integer({ label: "Height (px)", defaultValue: 200 }),
	}),
	primaryColor: txt("Primary color", { defaultValue: "var(--l2d-msg-bg)" }),
	transitionDuration: fields.integer({ label: "Transition duration (ms)", defaultValue: 1500 }),
	transitionType: fields.select({
		label: "Transition type",
		options: [
			{ label: "Slide", value: "slide" },
			{ label: "Fade", value: "fade" },
		],
		defaultValue: "slide",
	}),
	menus: fields.object({
		items: fields.array(live2dMenuItem, {
			label: "Menu items",
			itemLabel: (p) => p.fields.label.value || "Item",
		}),
		align: fields.select({
			label: "Menu alignment",
			options: [
				{ label: "Left", value: "left" },
				{ label: "Right", value: "right" },
			],
			defaultValue: "right",
		}),
	}),
	tips: fields.object({
		enable: fields.checkbox({ label: "Enable tips", defaultValue: true }),
		welcomeMessage: strArr("Welcome messages", "Message"),
		messages: strArr("Loop messages", "Message"),
		duration: fields.integer({ label: "Duration (ms)", defaultValue: 3000 }),
		interval: fields.integer({ label: "Interval (ms)", defaultValue: 6000 }),
		offset: fields.object({
			x: fields.number({ label: "X offset", defaultValue: 0 }),
			y: fields.number({ label: "Y offset", defaultValue: 0 }),
		}),
	}),
	responsive: fields.object({
		hideOnMobile: fields.checkbox({ label: "Hide on mobile", defaultValue: true }),
		mobileBreakpoint: fields.integer({ label: "Mobile breakpoint (px)", defaultValue: 768 }),
	}),
};

const plantumlSchema = {
	enable: fields.checkbox({ label: "Enable PlantUML", defaultValue: true }),
	server: fields.url({
		label: "PlantUML server",
		defaultValue: "https://www.plantuml.com/plantuml",
	}),
	lightTheme: txt("Light theme (empty = none)"),
	darkTheme: txt("Dark theme", { defaultValue: "cyborg" }),
};

// ── Singleton map ──────────────────────────────────────────────────────────

export function buildSettingsSingletons() {
	return {
		siteSettings: yamlSingleton("Site Settings", "src/settings/site", siteSchema),
		profileSettings: yamlSingleton("Profile", "src/settings/profile", profileSchema),
		announcementSettings: yamlSingleton(
			"Announcement",
			"src/settings/announcement",
			announcementSchema,
		),
		wallpaperSettings: yamlSingleton(
			"Background Wallpaper",
			"src/settings/wallpaper",
			wallpaperSchema,
		),
		commentSettings: yamlSingleton("Comments", "src/settings/comment", commentSchema),
		footerSettings: yamlSingleton("Footer", "src/settings/footer", footerSchema),
		fontSettings: yamlSingleton("Font", "src/settings/font", fontSchema),
		effectsSettings: yamlSingleton("Effects (Sakura)", "src/settings/effects", effectsSchema),
		sponsorSettings: yamlSingleton("Sponsor", "src/settings/sponsor", sponsorSchema),
		adsSettings: yamlSingleton("Advertisements", "src/settings/ads", adsSchema),
		coverImageSettings: yamlSingleton(
			"Cover Image",
			"src/settings/cover-image",
			coverImageSchema,
		),
		licenseSettings: yamlSingleton("License", "src/settings/license", licenseSchema),
		expressiveCodeSettings: yamlSingleton(
			"Expressive Code",
			"src/settings/expressive-code",
			expressiveCodeSchema,
		),
		sidebarSettings: yamlSingleton("Sidebar Layout", "src/settings/sidebar", sidebarSchema),
		navigationSettings: yamlSingleton(
			"Navigation",
			"src/settings/navigation",
			navigationSchema,
		),
		gallerySettings: yamlSingleton("Gallery", "src/settings/gallery", gallerySchema),
		friendsSettings: yamlSingleton("Friends", "src/settings/friends", friendsSchema),
		musicSettings: yamlSingleton("Music Player", "src/settings/music", musicSchema),
		pioSpineSettings: yamlSingleton("Pio Spine (看板娘)", "src/settings/pio-spine", pioSpineSchema),
		pioLive2dSettings: yamlSingleton(
			"Pio Live2D (看板娘)",
			"src/settings/pio-live2d",
			pioLive2dSchema,
		),
		plantumlSettings: yamlSingleton("PlantUML", "src/settings/plantuml", plantumlSchema),
	};
}

/** Alias for {@link buildSettingsSingletons} — call to get the singleton map. */
export const settingsSingletons = buildSettingsSingletons;
