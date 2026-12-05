// Placeholder stories, so the layout can be judged before there is anything to publish.
// Every word here is filler that says what belongs in its place. Delete this file when
// src/lib/content/stories.ts has a real source.
import type { Block, Story } from './types.js';

const body: Block[] = [
   {
      type: 'paragraph',
      text: 'Placeholder opening paragraph. The first paragraph of a story opens with a drop cap and runs at the full reading measure. It is long enough here to show how several lines of body text sit together, how the line length reads, and where the paragraph ends.'
   },
   {
      type: 'paragraph',
      text: 'Placeholder second paragraph. Body text continues in the reading serif. A paragraph of ordinary length follows the opener so the space between paragraphs can be judged, along with the color of a block of text on the page.'
   },
   {
      type: 'heading',
      text: 'Placeholder subheading inside the story'
   },
   {
      type: 'paragraph',
      text: 'Placeholder paragraph after a subheading. A subheading breaks a long story into parts, and the text under it starts without a drop cap. This paragraph shows the space above and below the subheading.'
   },
   {
      type: 'pull_quote',
      text: 'Placeholder pull quote: one sentence lifted from the story and set large.',
      attribution: 'Placeholder attribution'
   },
   {
      type: 'paragraph',
      text: 'Placeholder paragraph after a pull quote. The story picks up again at the reading measure. A figure follows, wider than the text, with its caption and credit under it.'
   },
   {
      type: 'figure',
      image: {
         alt: 'Placeholder image',
         caption: 'Placeholder caption that says what the image shows.',
         credit: 'Placeholder credit',
         ratio: '16 / 9'
      }
   },
   {
      type: 'paragraph',
      text: 'Placeholder closing paragraph. The last paragraph of the story ends the body, and the list of more stories from the same section follows it.'
   }
];

function placeholder(
   number: number,
   section: string,
   headline: string,
   published: string,
   has_image = true
): Story {
   return {
      slug: `placeholder-story-${number}`,
      section,
      headline,
      dek: 'Placeholder dek: one or two sentences under the headline that say what the story found and why it matters.',
      byline: 'Placeholder Byline',
      published,
      image: has_image
         ? {
              alt: 'Placeholder image',
              caption: 'Placeholder caption that says what the image shows.',
              credit: 'Placeholder credit'
           }
         : undefined,
      body
   };
}

export const placeholder_stories: Story[] = [
   placeholder(
      1,
      'housing',
      'Placeholder headline for the lead story, long enough to run onto a second line',
      '2026-01-07T09:00:00-06:00'
   ),
   placeholder(2, 'courts', 'Placeholder headline for a second story', '2026-01-06T09:00:00-06:00'),
   placeholder(
      3,
      'analysis',
      'Placeholder headline for a third story, somewhat longer than the second',
      '2026-01-05T09:00:00-06:00',
      false
   ),
   placeholder(
      4,
      'housing',
      'Placeholder headline for a fourth story',
      '2026-01-04T09:00:00-06:00'
   ),
   placeholder(
      5,
      'courts',
      'Placeholder headline for a fifth story that wraps',
      '2026-01-03T09:00:00-06:00'
   ),
   placeholder(
      6,
      'analysis',
      'Placeholder headline for a sixth story',
      '2026-01-02T09:00:00-06:00'
   ),
   placeholder(
      7,
      'housing',
      'Placeholder headline for a seventh story, the oldest on the page',
      '2026-01-01T09:00:00-06:00',
      false
   )
];
