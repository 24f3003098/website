import { getHomePageData } from '$lib/server/home';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => getHomePageData();
