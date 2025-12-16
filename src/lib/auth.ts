export interface LoginResponse {
	name: string;
	username: string;
	isAdmin: boolean;
	subsonicSalt: string;
	subsonicToken: string;
	token: string;
}
