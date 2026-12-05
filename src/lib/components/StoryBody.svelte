<script lang="ts">
   import type { Block } from '#lib/content/types.js';
   import Figure from './Figure.svelte';

   // The body of a story: its blocks, in order, in one column at the reading measure.
   // A figure is wider than the text.
   type Props = {
      blocks: Block[];
      // A story opens with a drop cap. A page that only borrows the body's layout,
      // such as About, does not.
      drop_cap?: boolean;
   };

   let { blocks, drop_cap = true }: Props = $props();
</script>

<div class={['story-body', drop_cap && 'drop-cap']}>
   {#each blocks as block, index (index)}
      {#if block.type === 'paragraph'}
         <p>{block.text}</p>
      {:else if block.type === 'heading'}
         <h2>{block.text}</h2>
      {:else if block.type === 'pull_quote'}
         <figure class="quote">
            <blockquote>{block.text}</blockquote>
            {#if block.attribution}
               <figcaption class="meta">{block.attribution}</figcaption>
            {/if}
         </figure>
      {:else if block.type === 'figure'}
         <Figure class="wide" image={block.image} />
      {/if}
   {/each}
</div>

<style>
   /* Three columns: the text in the middle at the reading measure, and a margin each
      side that a wide block grows into. The text takes its measure first, so on a
      narrow page the margins are gone and the text is the page's full width. */
   .story-body {
      display: grid;
      grid-template-columns: minmax(0, 1fr) min(var(--measure), 100%) minmax(0, 1fr);
      inline-size: 100%;
      max-inline-size: calc(var(--measure) + 16rem);
      margin-inline: auto;
      row-gap: var(--pad-xl);

      > :global(*) {
         grid-column: 2;
         margin: 0;
      }

      > :global(.wide) {
         grid-column: 1 / -1;
         margin-block: var(--pad-l);
      }

      p {
         --fl: 0.5;
         line-height: 1.6;
         text-wrap: pretty;
         hanging-punctuation: first;
      }

      /* The story opens with a drop cap three lines tall. */
      &.drop-cap p:first-child::first-letter {
         float: inline-start;
         margin-inline-end: 0.08em;
         font-family: var(--font-display);
         font-size: 3.5em;
         font-weight: var(--font-display-weight);
         line-height: 0.82;
         padding-block-start: 0.06em;
      }

      h2 {
         --fl: 2;
         margin-block-start: var(--pad-l);
         font-family: var(--font-display);
         font-weight: var(--font-display-weight);
         letter-spacing: -0.01em;
         text-wrap: balance;
      }

      .quote {
         display: flex;
         flex-direction: column;
         gap: var(--pad-s);
         margin-block: var(--pad-l);
         padding-block: var(--pad-l);
         border-block-start: 3px solid var(--rule);
         border-block-end: 1px solid var(--line);

         blockquote {
            margin: 0;
            padding: 0;
            border: 0;
            font-family: var(--font-display);
            font-size: clamp(1.5rem, 1.2rem + 1.4vi, 2.125rem);
            font-style: italic;
            font-weight: 500;
            line-height: 1.2;
            text-wrap: balance;
            color: var(--ink);
         }
      }
   }
</style>
