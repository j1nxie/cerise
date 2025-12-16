export interface NowPlayingEntry {
	id: string;
	title: string;
	artist: string;
	album: string;
	albumId: string;
	coverArt: string;
	duration: number;
	playCount: number;
	created: string;
	starred?: string;
	year?: number;
	genre?: string;
	size: number;
	contentType: string;
	suffix: string;
	path: string;
	playDate: string;
	username: string;
	minutesAgo: number;
	playerName: string;
}

export interface NowPlayingResponse {
	entry: NowPlayingEntry[];
}

export interface SubsonicResponse<T> {
	"subsonic-response": {
		status: "ok" | "failed";
		version: string;
		type: string;
		serverVersion: string;
		openSubsonic: boolean;
	} & T;
}
