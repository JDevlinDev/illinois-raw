import { list_stories } from '#lib/content/stories.js';
import type { PageLoad } from './$types';

export const load: PageLoad = () => {
   return { story: list_stories()[0] };
};
