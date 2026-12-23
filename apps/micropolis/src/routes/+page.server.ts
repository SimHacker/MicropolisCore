import { error } from '@sveltejs/kit';
import { findNodeByUrl } from '$lib/navigationTree';
import type { PageServerLoad } from './$types';

export const prerender = true;

/** The front page is the game: it takes the play page's title and description. */
export const load: PageServerLoad = async () => {
	const foundData = findNodeByUrl('/play/micropolis');
	if (!foundData) error(500, 'Site configuration error: /play/micropolis not found in siteStructure');
	return { node: foundData.node, fullPath: foundData.fullPath };
};
