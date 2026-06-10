import type { FriendLink, FriendsPageConfig } from "../types/config";

// 可以在src/content/spec/friends.md中编写友链页面下方的自定义内容

// 友链页面配置
export const friendsPageConfig: FriendsPageConfig = {
	// 页面标题，如果留空则使用 i18n 中的翻译
	title: "",

	// 页面描述文本，如果留空则使用 i18n 中的翻译
	description: "",

	// 是否显示底部自定义内容（friends.mdx 中的内容）
	showCustomContent: true,

	// 是否显示评论区，需要先在commentConfig.ts启用评论系统
	showComment: true,

	// 是否开启随机排序配置，如果开启，就会忽略权重，构建时进行一次随机排序
	randomizeSort: false,
};

// 友链配置
export const friendsConfig: FriendLink[] = [
	{
		title: "Astro",
		imgurl: "https://avatars.githubusercontent.com/u/44914786?v=4&s=640",
		desc: "The web framework for content-driven websites.",
		siteurl: "https://github.com/withastro/astro",
		tags: ["Framework"],
		weight: 10, // Weight: higher numbers sort first
		enabled: true, // Whether enabled
	},
	{
		title: "OWASP",
		imgurl: "https://avatars.githubusercontent.com/u/5658224?s=640",
		desc: "Open Worldwide Application Security Project.",
		siteurl: "https://owasp.org",
		tags: ["Security"],
		weight: 9,
		enabled: true,
	},
	{
		title: "Hack The Box",
		imgurl: "https://avatars.githubusercontent.com/u/13197983?s=640",
		desc: "Hands-on cybersecurity training and hacking labs.",
		siteurl: "https://www.hackthebox.com",
		tags: ["Labs"],
		weight: 8,
		enabled: true,
	},
];

// Get enabled friend links and sort them
export const getEnabledFriends = (): FriendLink[] => {
	const friends = friendsConfig.filter((friend) => friend.enabled);

	if (friendsPageConfig.randomizeSort) {
		return friends.sort(() => Math.random() - 0.5);
	}

	return friends.sort((a, b) => b.weight - a.weight);
};
