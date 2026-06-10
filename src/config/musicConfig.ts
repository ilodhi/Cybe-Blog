import type { MusicPlayerConfig } from "../types/config";

// Music player configuration
export const musicPlayerConfig: MusicPlayerConfig = {
	// How to disable the music player:
	// By default the template shows it in both the sidebar and the navbar.
	// 1. Sidebar: set the music component's `enable` to false in sidebarConfig.ts
	// 2. Navbar: set `showInNavbar` to false in this file

	// Whether to show the music player entry in the navbar
	showInNavbar: true,

	// Source mode: "meting" uses the Meting API, "local" uses a local playlist
	mode: "local",

	// Default volume (0-1)
	volume: 0.7,

	// Play mode: 'list' = loop list, 'one' = loop single, 'random' = shuffle
	playMode: "list",

	// Whether to enable lyrics
	showLyrics: true,

	// Meting API configuration (used when mode is "meting")
	meting: {
		// Meting API endpoint
		api: "https://api.i-meto.com/meting/api?server=:server&type=:type&id=:id&r=:r",
		// Platform: netease, tencent, kugou, xiami, baidu
		server: "netease",
		// Type: song, playlist, album, search, artist
		type: "playlist",
		// Playlist / album / song ID or search keyword
		id: "",
		// Auth token (optional)
		auth: "",
		// Fallback API endpoints (used when the primary API fails)
		fallbackApis: [
			"https://api.injahow.cn/meting/?server=:server&type=:type&id=:id",
			"https://api.moeyao.cn/meting/?server=:server&type=:type&id=:id",
		],
	},

	// Local playlist configuration (used when mode is "local")
	// Each track supports:
	//   name, artist, url (path to the audio file), cover (path to cover image)
	//   lrc: either a path to a .lrc file or the raw lyric string
	// Add your own tracks here, for example:
	// {
	//   name: "Song name",
	//   artist: "Artist",
	//   url: "/assets/music/song.mp3",
	//   cover: "/assets/music/cover.webp",
	//   lrc: "",
	// }
	local: {
		playlist: [],
	},
};
