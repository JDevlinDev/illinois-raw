<script lang="ts">
   import { PageHeader, Seo } from '#lib';

   // Placeholder parts of the research page. What the project shows, and how, is still
   // to be decided; this page fixes only where its parts sit.
   const parts = [
      { name: 'Records', text: 'Placeholder: what records the project is built on.' },
      { name: 'Method', text: 'Placeholder: how the records are collected and counted.' },
      { name: 'Findings', text: 'Placeholder: what the records show so far.' }
   ];
</script>

<Seo
   title="Research"
   description="Placeholder description of the research project."
   path="/research"
/>

<div class="frame-page">
   <PageHeader
      kicker="Research"
      title="Placeholder title of the research project"
      dek="Placeholder description: two sentences on what the research project measures and where its records come from."
   />

   <ul class="story-row">
      {#each parts as part (part.name)}
         <li class="part">
            <h2 class="section-label">{part.name}</h2>
            <p>{part.text}</p>
         </li>
      {/each}
   </ul>
</div>

<style>
   .part {
      display: flex;
      flex-direction: column;
      gap: var(--pad-m);
      margin: 0;

      p {
         margin: 0;
      }
   }
</style>
