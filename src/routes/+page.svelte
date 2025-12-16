<script lang="ts">
	import { onMount, onDestroy } from "svelte";
	import { invalidate } from "$app/navigation";
	import type { PageProps } from "./$types";

	const { data }: PageProps = $props();

	let intervalId: number | null = null;

	onMount(() => {
		intervalId = window.setInterval(() => {
			invalidate("app:nowplaying");
		}, data.pollingRate);
	});

	onDestroy(() => {
		if (intervalId !== null) {
			clearInterval(intervalId);
		}
	});

	let layoutData = $derived(data);

	/**
	 * Fetches the cover art URL. Requires the Navidrome instance to be accessible from the internet.
	 */
	function getCoverArtUrl(coverArt: string): string {
		const url = new URL(`${layoutData.navidromeUrl}/rest/getCoverArt`);
		url.searchParams.set("id", coverArt);
		url.searchParams.set("u", layoutData.username);
		url.searchParams.set("t", layoutData.subsonicToken);
		url.searchParams.set("s", layoutData.subsonicSalt);
		url.searchParams.set("v", "1.16.1");
		url.searchParams.set("c", "cerise");
		url.searchParams.set("size", "300");
		return url.toString();
	}
</script>

<div class="overlay">
	{#if data.error}
		<div class="error">{data.error}</div>
	{:else if data.currentSong}
		<div class="now-playing">
			<img
				src={getCoverArtUrl(data.currentSong.coverArt)}
				alt="{data.currentSong.album} cover"
				class="cover-art"
			/>
			<div class="info">
				<div class="title">{data.currentSong.title}</div>
				<div class="artist">{data.currentSong.artist}</div>
				<div class="album">{data.currentSong.album}</div>
			</div>
		</div>
	{:else}
		<div class="no-music">No music playing</div>
	{/if}
</div>

<style>
	.overlay {
		font-family:
			system-ui,
			-apple-system,
			sans-serif;
		background: rgba(0, 0, 0, 0.8);
		color: white;
		padding: 20px;
		border-radius: 10px;
		max-width: 400px;
	}

	.now-playing {
		display: flex;
		gap: 15px;
		align-items: center;
	}

	.cover-art {
		width: 100px;
		height: 100px;
		border-radius: 5px;
		object-fit: cover;
	}

	.info {
		flex: 1;
		min-width: 0;
	}

	.title {
		font-size: 18px;
		font-weight: bold;
		margin-bottom: 5px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.artist {
		font-size: 14px;
		color: #ccc;
		margin-bottom: 3px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.album {
		font-size: 12px;
		color: #999;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.error {
		color: #ff6b6b;
		padding: 10px;
	}

	.no-music {
		text-align: center;
		color: #999;
		padding: 20px;
	}
</style>
