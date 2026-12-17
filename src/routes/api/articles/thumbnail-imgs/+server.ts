import { fetchThumbnailImgFmt } from '#lib/scripts/fetchers.ts';

export const prerender = true;

// During SSR, `handleFetch` in `/src/hooks.server.ts` responds in place of this endpoint.
export const GET = async () => Response.json(await fetchThumbnailImgFmt());
