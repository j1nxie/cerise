import type { LayoutLoad } from "./$types";
import type { LoginResponse } from "$lib/auth";
import type { CeriseConfig } from "$lib/config";

export const load: LayoutLoad = async ({ fetch }) => {
	const config: CeriseConfig = await fetch("/config.json").then((res) => res.json());

	const login = await fetch("https://music.nazunacord.net/auth/login", {
		method: "POST",
		body: JSON.stringify({
			username: config.username,
			password: config.password,
		}),
	});

	const authData: LoginResponse = await login.json();

	return {
		...authData,
		navidromeUrl: config.navidromeUrl,
		pollingRate: config.pollingRate,
	};
};

export const ssr = false;
