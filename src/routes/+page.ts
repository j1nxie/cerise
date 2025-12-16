import type { PageLoad } from "./$types";
import {
	type NowPlayingEntry,
	type NowPlayingResponse,
	type SubsonicResponse,
} from "$lib/navidrome";

export const load: PageLoad = async ({ fetch, parent, depends }) => {
	depends("app:nowplaying");

	const { navidromeUrl, username, subsonicToken, subsonicSalt } = await parent();

	let currentSong: NowPlayingEntry | null = null;
	let error: string | null = null;

	try {
		const url = new URL(`${navidromeUrl}/rest/getNowPlaying`);
		url.searchParams.set("u", username);
		url.searchParams.set("t", subsonicToken);
		url.searchParams.set("s", subsonicSalt);
		url.searchParams.set("v", "1.16.1");
		url.searchParams.set("c", "cerise");
		url.searchParams.set("f", "json");

		const response = await fetch(url.toString());
		const data: SubsonicResponse<{ nowPlaying: NowPlayingResponse }> = await response.json();

		if (data["subsonic-response"].status === "failed") {
			throw new Error("Failed to fetch now playing");
		}

		const entries = data["subsonic-response"].nowPlaying?.entry || [];

		currentSong = entries.length > 0 ? entries[0] : null;
	} catch (err) {
		error = err instanceof Error ? err.message : "Failed to fetch now playing";
	}

	return {
		currentSong,
		error,
	};
};
