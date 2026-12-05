<script lang="ts">
   import { resolve } from '$app/paths';
   import { Seo, StoryCard } from '#lib';
   import type { PageProps } from './$types';

   let { data }: PageProps = $props();
</script>

<Seo path="/" />

<div class="frame-page">
   <h1 class="visually-hidden">Illinois RAW front page</h1>

   <section aria-label="Top stories">
      <div class="top">
         {#if data.lead}
            <StoryCard class="top-lead" story={data.lead} variant="lead" level={2} eager />
         {/if}
         <ul class="top-beside">
            {#each data.beside as story (story.slug)}
               <li><StoryCard {story} level={2} show_image={false} /></li>
            {/each}
         </ul>
      </div>
   </section>

   {#if data.latest.length}
      <section aria-labelledby="latest-label">
         <h2 class="section-label" id="latest-label">Latest</h2>
         <ul class="story-row">
            {#each data.latest as story (story.slug)}
               <li><StoryCard {story} /></li>
            {/each}
         </ul>
      </section>
   {/if}

   <section class="research" aria-labelledby="research-label">
      <h2 class="section-label" id="research-label">Research</h2>
      <div class="research-body">
         <p class="headline">Placeholder title of the research project</p>
         <p class="dek">
            Placeholder description: two sentences on what the research project measures and where
            its records come from.
         </p>
         <p><a class="more" href={resolve('/research')}>See the research</a></p>
      </div>
   </section>
</div>

<style>
   /* The top of the front page: the lead story, and the next stories beside it once
      the page is wide enough for two columns. */
   .top {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--pad-xl);

      .top-beside {
         display: flex;
         flex-direction: column;
         gap: var(--pad-xl);
         margin: 0;
         padding: 0;
         list-style: none;

         li {
            margin: 0;
            padding-block-start: var(--pad-xl);
            border-block-start: 1px solid var(--line);
         }
      }

      @container frame-main (width >= 60rem) {
         grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
         gap: 0;

         :global(.top-lead) {
            padding-inline-end: var(--pad-xxl);
         }

         .top-beside {
            padding-inline-start: var(--pad-xxl);
            border-inline-start: 1px solid var(--line);

            li:first-child {
               padding-block-start: 0;
               border-block-start: 0;
            }
         }
      }
   }

   .story-row li {
      margin: 0;
   }

   /* The research project's panel: a tinted band with its title on one side and its
      description on the other. */
   .research {
      .research-body {
         display: grid;
         grid-template-columns: minmax(0, 1fr);
         gap: var(--pad-l);
         padding: var(--pad-xxl);
         background: var(--surface-card);

         @container frame-main (width >= 48rem) {
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
            column-gap: var(--pad-xxl);

            .headline {
               grid-row: span 2;
            }
         }
      }

      .headline {
         --fl: 3;
      }

      p {
         margin: 0;
      }

      .more {
         font-family: var(--font-ui);
         font-size: var(--text-s);
         font-weight: var(--fw-semibold);
      }
   }
</style>
