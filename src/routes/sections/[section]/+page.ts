import { error } from '@sveltejs/kit';
import { list_section_stories } from '#lib/content/stories.js';
import { read_section } from '#lib/site.js';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
   const section = read_section(params.section);
   if (!section) error(404, 'Section not found');
   return { section, stories: list_section_stories(section.slug) };
};
