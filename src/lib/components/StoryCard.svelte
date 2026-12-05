<script lang="ts">
   import type { Story } from '#lib/content/types.js';
   import { format_date } from '#lib/dates.js';
   import { resolve } from '$app/paths';
   import { read_section } from '#lib/site.js';
   import type { HTMLAttributes } from 'svelte/elements';
   import Figure from './Figure.svelte';

   // One story as it appears in a list: on the front page, a section page, or under
   // another story.
   type Props = HTMLAttributes<HTMLElement> & {
      story: Story;
      // `lead` is the one large story at the top of a page. `standard` is a story in a
      // row of stories. `compact` is a headline and a date, for a list down a side.
      variant?: 'lead' | 'standard' | 'compact';
      // The heading level that fits where the card sits in the page's outline.
      level?: 2 | 3;
      // The section's own page already says which section the stories are in.
      show_section?: boolean;
      show_image?: boolean;
      // The image of the first story on a page loads at once.
      eager?: boolean;
   };

   let {
      story,
      variant = 'standard',
      level = 3,
      show_section = true,
      show_image = true,
      eager = false,
      class: class_name,
      ...rest
   }: Props = $props();

   let section = $derived(read_section(story.section));
</script>

<article {...rest} class={['story', variant, class_name]}>
   {#if show_image && story.image && variant !== 'compact'}
      <!-- The headline links to the story, so the image's link is skipped by the
           keyboard and by screen readers. -->
      <a
         class="story-image"
         href={resolve('/stories/[slug]', { slug: story.slug })}
         tabindex="-1"
         aria-hidden="true"
      >
         <Figure image={story.image} captioned={false} {eager} />
      </a>
   {/if}
   <div class="story-text">
      {#if show_section && section}
         <p class="kicker">
            <a href={resolve('/sections/[section]', { section: section.slug })}>{section.name}</a>
         </p>
      {/if}
      <svelte:element this={`h${level}`} class="headline">
         <a href={resolve('/stories/[slug]', { slug: story.slug })}>{story.headline}</a>
      </svelte:element>
      {#if variant !== 'compact'}
         <p class="dek">{story.dek}</p>
      {/if}
      <p class="meta">
         {#if variant !== 'compact'}<span>By {story.byline}</span>{/if}
         <time datetime={story.published}>{format_date(story.published)}</time>
      </p>
   </div>
</article>

<style>
   .story {
      display: flex;
      flex-direction: column;
      gap: var(--pad-l);

      .story-image {
         display: block;
         text-decoration: none;
      }

      .story-text {
         display: flex;
         flex-direction: column;
         gap: var(--pad-s);
      }

      .meta {
         display: flex;
         flex-wrap: wrap;
         gap: 0 var(--pad-m);
      }

      /* Sizes. A headline's size is its Graffiti fluid level. */
      .headline {
         --fl: 2;
      }

      .dek {
         font-size: var(--text-m);
      }

      &.lead {
         .headline {
            --fl: 5;
            letter-spacing: -0.02em;
         }

         .dek {
            --fl: 1;
            font-size: var(--fluid-type);
         }

         .story-text {
            gap: var(--pad-m);
         }
      }

      &.compact {
         .headline {
            --fl: 1;
         }
      }
   }
</style>
