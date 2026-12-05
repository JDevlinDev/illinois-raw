<script lang="ts">
   import { site } from '#lib/site.js';

   // Every page renders one of these to set its title, description, and share tags.
   type Props = {
      // The page's own title. Left out on the front page, which is titled by the site.
      title?: string;
      description?: string;
      // The page's path, starting with a slash.
      path: string;
      type?: 'website' | 'article';
      published?: string;
      // Keeps a page out of search results.
      noindex?: boolean;
   };

   let {
      title,
      description = site.description,
      path,
      type = 'website',
      published,
      noindex = false
   }: Props = $props();

   let full_title = $derived(title ? `${title} | ${site.name}` : `${site.name}: ${site.expansion}`);
   let canonical = $derived(site.url + path);
</script>

<svelte:head>
   <title>{full_title}</title>
   <meta name="description" content={description} />
   <link rel="canonical" href={canonical} />
   <meta property="og:site_name" content={site.name} />
   <meta property="og:type" content={type} />
   <meta property="og:title" content={title ?? site.name} />
   <meta property="og:description" content={description} />
   <meta property="og:url" content={canonical} />
   {#if published}
      <meta property="article:published_time" content={published} />
   {/if}
   {#if noindex}
      <meta name="robots" content="noindex" />
   {/if}
</svelte:head>
