// WebKit can bypass the service worker for media byte ranges. Play saved
// recordings directly from a Blob so the media element can seek locally.
export const audioCache = 'funkfragen-audio-v1';
const sources = new WeakMap<HTMLAudioElement, string>();

export function releaseAudio(player?: HTMLAudioElement) {
	if (!player) return;
	const url = sources.get(player);
	if (url) URL.revokeObjectURL(url);
	sources.delete(player);
}

export async function playAudio(player: HTMLAudioElement) {
	const remote = player.src;
	if (remote.startsWith('blob:') || !window.caches) return player.play();
	releaseAudio(player);
	// Older offline downloads used voice-specific title keys.
	const legacy = remote.replace('/titles/de/', '/titles/de/thorsten/')
		.replace('/titles/en/', '/titles/en/heart/');
	const saved = await caches.match(remote, { cacheName: audioCache })
		.then(hit => hit ?? (legacy !== remote ? caches.match(legacy, { cacheName: audioCache }) : undefined))
		.then(response => response?.blob()).catch(() => undefined);
	if (player.src !== remote || !player.isConnected) return;
	if (saved) {
		const time = player.currentTime;
		const url = URL.createObjectURL(saved);
		sources.set(player, url);
		player.src = url;
		if (time) player.currentTime = time;
	}
	return player.play();
}
