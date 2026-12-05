<script lang="ts">
   import { PageHeader, Seo, StoryBody } from '#lib';
   import type { Block } from '#lib/content/types.js';
   import { site } from '#lib/site.js';

   // Placeholder text. The About page reads as a story's body does.
   const blocks: Block[] = [
      {
         type: 'paragraph',
         text: 'Placeholder: what Illinois RAW is, who publishes it, and what it covers.'
      },
      { type: 'heading', text: 'Placeholder: how the reporting is done' },
      {
         type: 'paragraph',
         text: 'Placeholder: where the records come from, how facts are checked, and how corrections are made.'
      },
      { type: 'heading', text: 'Placeholder: how to get in touch' },
      { type: 'paragraph', text: 'Placeholder: how a reader sends a tip or a correction.' }
   ];
</script>

<Seo title="About" path="/about" />

<div class="frame-page">
   <PageHeader kicker="About" title={site.name} dek={site.expansion} />
   <StoryBody {blocks} drop_cap={false} />
</div>
