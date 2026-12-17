import type { HandleFetch } from '@sveltejs/kit/hooks';
import { fetchThumbnailImgFmt } from '#lib/scripts/fetchers.ts';

/** The prerendered endpoint that `load` functions fetch. */
const THUMBNAIL_IMGS_ENDPOINT = '/api/articles/thumbnail-imgs';

/**
 * Resolved only once, since the thumbnail image formats never change after the build.
 * (The dev server reloads this module when a thumbnail image is added or removed.)
 */
let thumbnailImgFmts: ReturnType<typeof fetchThumbnailImgFmt> | undefined;

/**
 * Responds to server-side fetches for the prerendered endpoint without making an HTTP request.
 *
 * SvelteKit requests prerendered paths over HTTP even during SSR, without forwarding cookies.
 * Preview deployments are behind Cloudflare Access, which redirects such requests to its login
 * page, so `load` functions would fail to parse the response and the page would respond with 500.
 */
export const handleFetch: HandleFetch = async ({ event, request, fetch }) => {
	const url = new URL(request.url);
	if (url.origin === event.url.origin && url.pathname === THUMBNAIL_IMGS_ENDPOINT)
		return Response.json(await (thumbnailImgFmts ??= fetchThumbnailImgFmt()));

	return fetch(request);
};
