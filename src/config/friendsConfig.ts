import type {
	FriendLink,
	FriendsPageConfig,
} from "../types/config";
import { loadYamlConfig } from "../utils/load-yaml-config";

export type FriendsSiteCard = {
	name: string;
	desc: string;
	url: string;
	avatar: string;
	email: string;
};

export type FriendsPageNote = {
	title: string;
	content: string;
};

type FriendsYaml = {
	page: FriendsPageConfig;
	links: FriendLink[];
	siteCard: FriendsSiteCard;
	notes: FriendsPageNote[];
};

const friendsData = loadYamlConfig<FriendsYaml>("friends");

export const friendsPageConfig = friendsData.page;
export const friendsConfig = friendsData.links;
export const friendsSiteCard = friendsData.siteCard;
export const friendsPageNotes = friendsData.notes;

export const getEnabledFriends = (): FriendLink[] => {
	const friends = friendsConfig.filter((friend) => friend.enabled);

	if (friendsPageConfig.randomizeSort) {
		return friends.sort(() => Math.random() - 0.5);
	}

	return friends.sort((a, b) => b.weight - a.weight);
};
