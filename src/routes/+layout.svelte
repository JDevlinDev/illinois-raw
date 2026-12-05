<script lang="ts">
   import '@drop-in/graffiti/graffiti.css';
   import '../app.css';
   import favicon from '#lib/assets/favicon.svg';
   import { SiteFooter, SiteHeader } from '#lib';
   import type { LayoutProps } from './$types';

   let { children }: LayoutProps = $props();
</script>

<svelte:head>
   <link rel="icon" href={favicon} />
</svelte:head>

<div class="frame">
   <a class="skip-link" href="#main">Skip to content</a>
   <SiteHeader />
   <main id="main" class="frame-main" tabindex="-1">
      {@render children()}
   </main>
   <SiteFooter />
</div>

<style>
   /* The site frame: masthead and navigation, the page, and the footer, which sits at
      the bottom of the window when the page is short. The whole document scrolls. */
   .frame {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: auto auto 1fr auto;
      min-height: 100dvh;
      background: var(--surface-page);
      color: var(--ink);

      /* Shown only when the keyboard reaches it: the first stop on every page. */
      .skip-link {
         position: absolute;
         inset-block-start: var(--pad-s);
         inset-inline-start: var(--pad-s);
         z-index: 20;
         padding: var(--pad-s) var(--pad-l);
         background: var(--ink);
         color: var(--surface-page);
         font-family: var(--font-ui);
         font-size: var(--text-s);

         &:not(:focus-visible) {
            clip-path: inset(50%);
            inline-size: 1px;
            block-size: 1px;
            overflow: hidden;
            padding: 0;
         }
      }

      /* The content area is a container, so a page lays itself out by the width it has
         here, not the window's. */
      .frame-main {
         container: frame-main / inline-size;
         outline: none;

         /* A page wraps its content in `frame-page` to take the frame's width, its
            side gutters, and the spacing between its parts. Each part of a page spaces
            its own contents. */
         :global(.frame-page) {
            display: flex;
            flex-direction: column;
            gap: var(--pad-xxxl);
            max-inline-size: var(--page-max);
            margin-inline: auto;
            padding: var(--pad-xxl) var(--page-gutter) var(--vs-xl);
         }

         :global(.frame-page > section) {
            display: flex;
            flex-direction: column;
            gap: var(--pad-xl);
         }

         /* A row of stories: one column on a narrow page and three on a wide one, with a
            hairline between neighbors either way. */
         :global(.story-row) {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            gap: var(--pad-xl);
            margin: 0;
            padding: 0;
            list-style: none;
         }

         :global(.story-row > * + *) {
            padding-block-start: var(--pad-xl);
            border-block-start: 1px solid var(--line);
         }

         @container frame-main (width >= 48rem) {
            :global(.story-row) {
               grid-template-columns: repeat(3, minmax(0, 1fr));
               gap: var(--pad-xxl) calc(var(--pad-xl) * 2);
            }

            :global(.story-row > *) {
               position: relative;
               padding-block-start: 0;
               border-block-start: 0;
            }

            /* The hairline runs down the middle of the gap, before every story but
               the first of each line. */
            :global(.story-row > :not(:nth-child(3n + 1))::before) {
               content: '';
               position: absolute;
               inset-block: 0;
               inset-inline-start: calc(var(--pad-xl) * -1);
               border-inline-start: 1px solid var(--line);
            }
         }
      }
   }

   /* Printing shows the page alone, at the paper's width. */
   @media print {
      .frame {
         display: block;
         min-height: 0;
         background: none;
      }
   }
</style>
