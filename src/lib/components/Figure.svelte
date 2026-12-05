<script lang="ts">
   import type { Image } from '#lib/content/types.js';
   import type { HTMLAttributes } from 'svelte/elements';

   type Props = HTMLAttributes<HTMLElement> & {
      image: Image;
      // A card shows the picture alone; a story shows its caption and credit too.
      captioned?: boolean;
      // The first image on a page loads at once; the rest wait until they are near.
      eager?: boolean;
   };

   let { image, captioned = true, eager = false, ...rest }: Props = $props();

   let has_caption = $derived(captioned && Boolean(image.caption || image.credit));
</script>

<figure {...rest} style:--ratio={image.ratio ?? '3 / 2'}>
   {#if image.src}
      <img src={image.src} alt={image.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
   {:else}
      <!-- No file yet: a hatched box of the right shape stands in for the image. -->
      <div class="placeholder" role="img" aria-label={image.alt}>
         <span class="meta">Image</span>
      </div>
   {/if}
   {#if has_caption}
      <figcaption>
         {#if image.caption}<span class="caption">{image.caption}</span>{/if}
         {#if image.credit}<span class="meta">{image.credit}</span>{/if}
      </figcaption>
   {/if}
</figure>

<style>
   figure {
      margin: 0;

      img,
      .placeholder {
         display: block;
         inline-size: 100%;
         aspect-ratio: var(--ratio);
         background: var(--surface-raised);
      }

      img {
         object-fit: cover;
      }

      .placeholder {
         display: grid;
         place-items: center;
         background-image: repeating-linear-gradient(
            -45deg,
            transparent 0 10px,
            var(--line) 10px 11px
         );
      }

      figcaption {
         display: flex;
         flex-wrap: wrap;
         align-items: baseline;
         gap: var(--pad-xs) var(--pad-m);
         padding-block-start: var(--pad-s);
         font-family: var(--font-ui);
         font-size: var(--text-s);
         line-height: 1.4;
         color: var(--ink-muted);
      }
   }
</style>
