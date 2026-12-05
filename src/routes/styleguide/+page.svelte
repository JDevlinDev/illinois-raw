<script lang="ts">
   import { resolve } from '$app/paths';
   import { Figure, PageHeader, Seo, StoryBody, StoryCard } from '#lib';
   import type { PageProps } from './$types';

   // One page that shows every part of the design, to judge a change to a token or a
   // component in one place. It is not linked from the site and is kept out of search.
   let { data }: PageProps = $props();

   const colors = [
      '--surface-page',
      '--surface-card',
      '--surface-raised',
      '--line',
      '--ink-muted',
      '--ink',
      '--red-fill',
      '--red-ink',
      '--blue-fill',
      '--blue-ink'
   ];

   const levels = [6, 5, 4, 3, 2, 1, 0, -1];
</script>

<Seo title="Style guide" path="/styleguide" noindex />

<div class="frame-page">
   <PageHeader
      kicker="Style guide"
      title="Every part of the design on one page"
      dek="Tokens are named in src/app.css and valued in the theme file. Each part below is one component or one shared text style."
   />

   <section>
      <h2 class="section-label">Colors</h2>
      <ul class="swatches">
         {#each colors as color (color)}
            <li>
               <span class="swatch" style:background="var({color})"></span>
               <span class="meta">{color}</span>
            </li>
         {/each}
      </ul>
   </section>

   <section>
      <h2 class="section-label">Type scale</h2>
      <div class="scale">
         {#each levels as level (level)}
            <p class="meta">--fl: {level}</p>
            <p class="headline" style:--fl={level}>Illinois RAW</p>
         {/each}
      </div>
   </section>

   <section>
      <h2 class="section-label">Fonts</h2>
      <div class="fonts">
         <p class="meta">--font-display</p>
         <p class="headline" style:--fl="3">Headlines are set in the display serif</p>
         <p class="meta">--font-sans</p>
         <p>Body text is set in the reading serif, <em>with its italic</em> for emphasis.</p>
         <p class="meta">--font-ui</p>
         <p style:font-family="var(--font-ui)">Labels and navigation are set in the sans.</p>
         <p class="meta">--font-mono</p>
         <p style:font-family="var(--font-mono)">Datelines are set in the mono: 2026-01-07</p>
      </div>
   </section>

   <section>
      <h2 class="section-label">Text styles</h2>
      <div class="fonts">
         <p class="meta">.kicker</p>
         <p class="kicker">Section name</p>
         <p class="meta">.headline</p>
         <p class="headline" style:--fl="3">A headline at fluid level three</p>
         <p class="meta">.dek</p>
         <p class="dek">The sentence under a headline that says what the story found.</p>
         <p class="meta">.meta</p>
         <p class="meta">By Placeholder Byline · January 7, 2026</p>
         <p class="meta">link</p>
         <p>A sentence with <a href={resolve('/styleguide')}>a link</a> in it.</p>
         <p class="meta">.button</p>
         <p><button class="button" type="button">Button</button></p>
      </div>
   </section>

   {#if data.story}
      <section>
         <h2 class="section-label">Story card: lead</h2>
         <StoryCard story={data.story} variant="lead" />
      </section>

      <section>
         <h2 class="section-label">Story card: standard and compact</h2>
         <ul class="story-row">
            <li><StoryCard story={data.story} /></li>
            <li><StoryCard story={data.story} show_image={false} /></li>
            <li><StoryCard story={data.story} variant="compact" /></li>
         </ul>
      </section>

      <section>
         <h2 class="section-label">Figure</h2>
         <Figure
            image={{
               alt: 'Placeholder image',
               caption: 'Placeholder caption that says what the image shows.',
               credit: 'Placeholder credit',
               ratio: '21 / 9'
            }}
         />
      </section>

      <section>
         <h2 class="section-label">Story body</h2>
         <StoryBody blocks={data.story.body} />
      </section>
   {/if}
</div>

<style>
   .swatches {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
      gap: var(--pad-l);
      margin: 0;
      padding: 0;
      list-style: none;

      li {
         display: flex;
         flex-direction: column;
         gap: var(--pad-xs);
         margin: 0;
      }

      .swatch {
         block-size: 4rem;
         border: 1px solid var(--line);
      }
   }

   /* A label in the first column and its sample in the second. */
   .scale,
   .fonts {
      display: grid;
      grid-template-columns: 9rem minmax(0, 1fr);
      align-items: baseline;
      gap: var(--pad-m) var(--pad-l);

      p {
         margin: 0;
      }
   }

   .story-row li {
      margin: 0;
   }
</style>
