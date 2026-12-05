// Where stories come from. Pages ask these functions for stories and never read a
// source themselves, so replacing the placeholder list with Markdown files, a database,
// or a CMS changes this file only.
import { placeholder_stories } from './placeholder.js';
import type { Story } from './types.js';

// Every story, newest first.
export function list_stories(): Story[] {
   return [...placeholder_stories].sort((a, b) => b.published.localeCompare(a.published));
}

export function list_section_stories(section: string): Story[] {
   return list_stories().filter((story) => story.section === section);
}

export function read_story(slug: string): Story | undefined {
   return placeholder_stories.find((story) => story.slug === slug);
}
