import { list_stories } from '#lib/content/stories.js';
import type { PageLoad } from './$types';

export const load: PageLoad = () => {
   // The newest story leads, the next three run beside it, and the rest follow below.
   const [lead, ...rest] = list_stories();
   return { lead, beside: rest.slice(0, 3), latest: rest.slice(3, 9) };
};
