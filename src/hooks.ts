import { splitPath } from '$lib/config/seoConfig';
import type { Reroute } from '@sveltejs/kit/hooks';

export const reroute: Reroute = ({ url }) => splitPath(url.pathname).route;
