<script lang="ts">
   import { resolve } from '$app/paths';
   import { page } from '$app/state';
   import { PageHeader } from '#lib';
</script>

<svelte:head>
   <title>{page.status} | Illinois RAW</title>
   <meta name="robots" content="noindex" />
</svelte:head>

<div class="frame-page">
   <PageHeader
      kicker="Error {page.status}"
      title={page.status === 404 ? 'Page not found' : 'Something went wrong'}
      dek={page.status === 404
         ? 'No page lives at this address. It may have moved, or the link may be wrong.'
         : page.error?.message}
   />
   <p><a href={resolve('/')}>Go to the front page</a></p>
</div>
