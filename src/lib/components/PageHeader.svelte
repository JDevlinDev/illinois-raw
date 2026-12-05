<script lang="ts">
   import type { HTMLAttributes } from 'svelte/elements';

   // The top of a page that is not a story: a section, or a page such as About.
   type Props = HTMLAttributes<HTMLElement> & {
      title: string;
      kicker?: string;
      dek?: string;
   };

   let { title, kicker, dek, ...rest }: Props = $props();
</script>

<header {...rest}>
   {#if kicker}<p class="kicker">{kicker}</p>{/if}
   <h1 class="headline">{title}</h1>
   {#if dek}<p class="dek">{dek}</p>{/if}
</header>

<style>
   header {
      display: flex;
      flex-direction: column;
      gap: var(--pad-m);
      padding-block-end: var(--pad-xl);
      border-block-end: 1px solid var(--line);

      .headline {
         --fl: 5;
         letter-spacing: -0.02em;
      }

      .dek {
         --fl: 1;
         max-inline-size: var(--measure);
         font-size: var(--fluid-type);
      }
   }
</style>
