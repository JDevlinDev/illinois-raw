import { error } from '@sveltejs/kit';
import { list_section_stories, read_story } from '#lib/content/stories.js';
import { read_section } from '#lib/site.js';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
   const story = read_story(params.slug);
   if (!story) error(404, 'Story not found');
   // Up to three other stories from the same section, newest first.
   const more = list_section_stories(story.section)
      .filter((other) => other.slug !== story.slug)
      .slice(0, 3);
   return { story, section: read_section(story.section), more };
};
