<script lang="ts">
   import { resolve } from '$app/paths';
   import { PageHeader, Seo, StoryCard } from '#lib';
   import type { PageProps } from './$types';

   let { data }: PageProps = $props();
</script>

<Seo
   title={data.section.name}
   description={data.section.description}
   path={resolve('/sections/[section]', { section: data.section.slug })}
/>

<div class="frame-page">
   <PageHeader kicker="Section" title={data.section.name} dek={data.section.description} />

   {#if data.stories.length}
      <ul class="story-row">
         {#each data.stories as story, index (story.slug)}
            <li><StoryCard {story} level={2} show_section={false} eager={index === 0} /></li>
         {/each}
      </ul>
   {:else}
      <p>No stories in this section yet.</p>
   {/if}
</div>

<style>
   .story-row li {
      margin: 0;
   }
</style>
