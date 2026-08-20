/**
 * One-time migration: export current TypeScript config values to YAML files
 * Run before config.ts files are switched to YAML loaders.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import yaml from "yaml";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "src/settings");
mkdirSync(outDir, { recursive: true });

const importConfig = (rel) =>
	import(pathToFileURL(path.join(root, rel)).href);

const { siteConfig } = await importConfig("src/config/siteConfig.ts");
const { profileConfig } = await importConfig("src/config/profileConfig.ts");
const { announcementConfig } = await importConfig(
	"src/config/announcementConfig.ts",
);
const { backgroundWallpaper } = await importConfig(
	"src/config/backgroundWallpaper.ts",
);
const { commentConfig } = await importConfig("src/config/commentConfig.ts");
const { footerConfig } = await importConfig("src/config/footerConfig.ts");
const { fontConfig } = await importConfig("src/config/fontConfig.ts");
const { sakuraConfig } = await importConfig("src/config/effectsConfig.ts");
const { sponsorConfig } = await importConfig("src/config/sponsorConfig.ts");
const { adConfig1, adConfig2 } = await importConfig("src/config/adConfig.ts");
const { coverImageConfig } = await importConfig(
	"src/config/coverImageConfig.ts",
);
const { licenseConfig } = await importConfig("src/config/licenseConfig.ts");
const { expressiveCodeConfig } = await importConfig(
	"src/config/expressiveCodeConfig.ts",
);
const { sidebarLayoutConfig } = await importConfig(
	"src/config/sidebarConfig.ts",
);
const { navBarSearchConfig } = await importConfig("src/config/navBarConfig.ts");
const { galleryConfig } = await importConfig("src/config/galleryConfig.ts");
const { friendsPageConfig, friendsConfig } = await importConfig(
	"src/config/friendsConfig.ts",
);
const { musicPlayerConfig } = await importConfig("src/config/musicConfig.ts");
const { spineModelConfig, live2dWidgetConfig } = await importConfig(
	"src/config/pioConfig.ts",
);
const { plantumlConfig } = await importConfig("src/config/plantumlConfig.ts");

// Site config without runtime-only font object
const { font: _font, ...siteData } = siteConfig;

const writes = [
	["site.yaml", siteData],
	[
		"profile.yaml",
		profileConfig,
	],
	["announcement.yaml", announcementConfig],
	["wallpaper.yaml", backgroundWallpaper],
	["comment.yaml", commentConfig],
	[
		"footer.yaml",
		{
			...footerConfig,
			customHtml: "",
		},
	],
	[
		"font.yaml",
		{
			enable: fontConfig.enable,
			preload: fontConfig.preload,
			selected: fontConfig.selected,
		},
	],
	["effects.yaml", sakuraConfig],
	["sponsor.yaml", sponsorConfig],
	["ads.yaml", { ad1: adConfig1, ad2: adConfig2 }],
	["cover-image.yaml", coverImageConfig],
	["license.yaml", licenseConfig],
	["expressive-code.yaml", expressiveCodeConfig],
	["sidebar.yaml", sidebarLayoutConfig],
	[
		"navigation.yaml",
		{
			search: navBarSearchConfig,
			// Explicit nav links (editable in CMS; presets resolved at runtime if needed)
			links: [
				{ name: "Home", url: "/", icon: "material-symbols:home" },
				{
					name: "Posts",
					url: "/post/",
					icon: "material-symbols:article-rounded",
					children: [
						{ name: "Archive", url: "/archive/", icon: "material-symbols:archive" },
						{
							name: "Categories",
							url: "/categories/",
							icon: "material-symbols:folder-open-rounded",
						},
						{ name: "Tags", url: "/tags/", icon: "material-symbols:tag-rounded" },
					],
				},
				{ name: "Friends", url: "/friends/", icon: "material-symbols:group" },
				{ name: "Guestbook", url: "/guestbook/", icon: "material-symbols:chat" },
				{
					name: "Me",
					url: "/my/",
					icon: "material-symbols:person",
					children: [
						{
							name: "Gallery",
							url: "/gallery/",
							icon: "material-symbols:photo-library",
						},
						{ name: "Bangumi", url: "/bangumi/", icon: "material-symbols:movie" },
					],
				},
				{
					name: "About",
					url: "/content/",
					icon: "material-symbols:info",
					children: [
						{ name: "Sponsor", url: "/sponsor/", icon: "material-symbols:favorite" },
						{ name: "About", url: "/about/", icon: "material-symbols:person" },
					],
				},
				{
					name: "Links",
					url: "/links/",
					icon: "material-symbols:link",
					children: [
						{
							name: "GitHub",
							url: "https://github.com/CuteLeaf/Firefly",
							external: true,
							icon: "fa7-brands:github",
						},
					],
				},
			],
		},
	],
	["gallery.yaml", galleryConfig],
	[
		"friends.yaml",
		{
			page: friendsPageConfig,
			links: friendsConfig,
			siteCard: {
				name: "Firefly",
				desc: "My journey to becoming a junior penetration tester.",
				url: "https://firefly.cuteleaf.cn",
				avatar: "https://avatars.githubusercontent.com/u/44914786?v=4&s=640",
				email: "you@example.com",
			},
			notes: [
				{
					title: "Reciprocity",
					content:
						"Please add this site to your links page first; once confirmed I'll add yours.",
				},
				{
					title: "Link maintenance",
					content:
						"Sites that stay unreachable for a long time or violate content rules will be removed.",
				},
				{
					title: "Content guidelines",
					content:
						"Content should be positive and must not contain anything illegal or inappropriate.",
				},
				{
					title: "Site requirements",
					content:
						"HTTPS support, mostly original content, reachable and regularly updated.",
				},
			],
		},
	],
	["music.yaml", musicPlayerConfig],
	["pio-spine.yaml", spineModelConfig],
	["pio-live2d.yaml", live2dWidgetConfig],
	["plantuml.yaml", plantumlConfig],
];

for (const [file, data] of writes) {
	const filePath = path.join(outDir, file);
	writeFileSync(filePath, yaml.stringify(data, { lineWidth: 0 }));
	console.log(`Wrote ${filePath}`);
}

console.log("\nDone. Settings YAML files created in src/settings/");
