<script lang="ts">
   import { resolve } from '$app/paths';
   import { Figure, Seo, StoryBody, StoryCard } from '#lib';
   import { format_date } from '#lib/dates.js';
   import type { PageProps } from './$types';

   let { data }: PageProps = $props();
   let story = $derived(data.story);
</script>

<Seo
   title={story.headline}
   description={story.dek}
   path={resolve('/stories/[slug]', { slug: story.slug })}
   type="article"
   published={story.published}
/>

<div class="frame-page">
   <article class="story">
      <header class="story-header">
         {#if data.section}
            <p class="kicker">
               <a href={resolve('/sections/[section]', { section: data.section.slug })}>
                  {data.section.name}
               </a>
            </p>
         {/if}
         <h1 class="headline">{story.headline}</h1>
         <p class="dek">{story.dek}</p>
         <p class="meta">
            <span>By {story.byline}</span>
            <time datetime={story.published}>{format_date(story.published)}</time>
            {#if story.updated}
               <span>
                  Updated <time datetime={story.updated}>{format_date(story.updated)}</time>
               </span>
            {/if}
         </p>
      </header>

      {#if story.image}
         <Figure class="story-image" image={story.image} eager />
      {/if}

      <StoryBody blocks={story.body} />
   </article>

   {#if data.more.length && data.section}
      <section aria-labelledby="more-label">
         <h2 class="section-label" id="more-label">More in {data.section.name}</h2>
         <ul class="story-row">
            {#each data.more as other (other.slug)}
               <li><StoryCard story={other} show_section={false} /></li>
            {/each}
         </ul>
      </section>
   {/if}
</div>

<style>
   /* A story is centered on the page: its header, then its image, both as wide as the
      body's text and margins together, then the body. */
   .story {
      --story-width: calc(var(--measure) + 16rem);
      display: flex;
      flex-direction: column;
      gap: var(--pad-xxl);

      .story-header,
      :global(.story-image) {
         inline-size: 100%;
         max-inline-size: var(--story-width);
         margin-inline: auto;
      }

      .story-header {
         display: flex;
         flex-direction: column;
         align-items: center;
         gap: var(--pad-l);
         text-align: center;

         .headline {
            --fl: 5;
            letter-spacing: -0.02em;
         }

         .dek {
            --fl: 1.5;
            max-inline-size: var(--measure);
            font-size: var(--fluid-type);
         }

         .meta {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 0 var(--pad-l);
            inline-size: 100%;
            padding-block-start: var(--pad-l);
            border-block-start: 1px solid var(--line);
         }
      }
   }

   .story-row li {
      margin: 0;
   }
</style>
