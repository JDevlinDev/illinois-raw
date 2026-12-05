<script lang="ts">
   import { resolve } from '$app/paths';
   import { page } from '$app/state';
   import { pages, sections, site } from '#lib/site.js';

   // The top of every page: the nameplate, then the navigation, which stays at the top
   // of the window as the page scrolls.

   // Marks the link to the page being shown.
   function current(href: string): 'page' | undefined {
      return page.url.pathname === href ? 'page' : undefined;
   }
</script>

<header class="masthead">
   <div class="masthead-inner">
      <p class="meta strip">
         <span>{site.expansion}</span>
         <span class="strip-domain">{site.domain}</span>
      </p>
      <a class="nameplate" href={resolve('/')} aria-label="{site.name}, front page">
         Illinois <span class="nameplate-raw">RAW</span>
      </a>
   </div>
</header>

<nav class="site-nav" aria-label="Sections">
   <ul class="site-nav-inner">
      {#each sections as section (section.slug)}
         {@const href = resolve('/sections/[section]', { section: section.slug })}
         <li>
            <a
               href={resolve('/sections/[section]', { section: section.slug })}
               aria-current={current(href)}
            >
               {section.name}
            </a>
         </li>
      {/each}
      {#each pages as link (link.href)}
         <li>
            <a href={resolve(link.href)} aria-current={current(resolve(link.href))}>{link.name}</a>
         </li>
      {/each}
   </ul>
</nav>

<style>
   .masthead {
      background: var(--surface-page);

      .masthead-inner {
         display: flex;
         flex-direction: column;
         gap: var(--pad-s);
         max-inline-size: var(--page-max);
         margin-inline: auto;
         padding: var(--pad-m) var(--page-gutter) var(--pad-l);
      }

      .strip {
         display: flex;
         justify-content: space-between;
         gap: var(--pad-l);
         padding-block-end: var(--pad-s);
         border-block-end: 1px solid var(--line);
      }

      .nameplate {
         align-self: start;
         font-family: var(--font-display);
         font-size: clamp(2.75rem, 1.6rem + 6vi, 5.5rem);
         font-weight: 800;
         line-height: 0.95;
         letter-spacing: -0.035em;
         color: var(--ink);
         text-decoration: none;

         .nameplate-raw {
            color: var(--red-ink);
         }
      }
   }

   /* On a narrow window the domain gives its room to the full name. */
   @media (width < 36rem) {
      .strip-domain {
         display: none;
      }
   }

   .site-nav {
      position: sticky;
      inset-block-start: 0;
      z-index: 10;
      background: var(--surface-page);
      border-block-start: 3px solid var(--rule);
      border-block-end: 1px solid var(--line);

      /* When the links do not fit, the row scrolls sideways instead of wrapping. */
      .site-nav-inner {
         display: flex;
         gap: var(--pad-xl);
         max-inline-size: var(--page-max);
         margin: 0 auto;
         padding: 0 var(--page-gutter);
         list-style: none;
         overflow-x: auto;
         scrollbar-width: none;
         /* The row fades out at its end, which shows there is more to scroll to. The
            fade is as wide as the gutter, so a row that fits loses nothing. */
         mask-image: linear-gradient(to left, transparent, black calc(var(--page-gutter) * 2));
      }

      li {
         margin: 0;
         padding: 0;
         flex: none;
      }

      a {
         display: block;
         padding-block: var(--pad-m);
         font-family: var(--font-ui);
         font-size: var(--text-s);
         font-weight: var(--fw-semibold);
         letter-spacing: 0.06em;
         text-transform: uppercase;
         text-decoration: none;
         color: var(--ink);
         /* The mark under the current page's link sits on the row's bottom line. */
         box-shadow: inset 0 -3px 0 transparent;

         &:hover {
            color: var(--red-ink);
         }

         &[aria-current='page'] {
            box-shadow: inset 0 -3px 0 var(--red-ink);
         }
      }
   }

   @media print {
      .site-nav {
         display: none;
      }
   }
</style>
