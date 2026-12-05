<script lang="ts">
   import { resolve } from '$app/paths';
   import { pages, sections, site } from '#lib/site.js';

   // The year the page was built. The site is rebuilt when a story is published.
   const year = new Date().getFullYear();
</script>

<footer class="site-footer">
   <div class="site-footer-inner">
      <div class="about">
         <a class="nameplate" href={resolve('/')}>
            Illinois <span class="nameplate-raw">RAW</span>
         </a>
         <p class="meta">{site.expansion}</p>
      </div>
      <nav aria-label="Footer sections">
         <h2 class="kicker">Sections</h2>
         <ul>
            {#each sections as section (section.slug)}
               <li>
                  <a href={resolve('/sections/[section]', { section: section.slug })}>
                     {section.name}
                  </a>
               </li>
            {/each}
         </ul>
      </nav>
      <nav aria-label="Footer pages">
         <h2 class="kicker">Illinois RAW</h2>
         <ul>
            {#each pages as link (link.href)}
               <li><a href={resolve(link.href)}>{link.name}</a></li>
            {/each}
         </ul>
      </nav>
      <p class="meta legal">&copy; {year} {site.name}</p>
   </div>
</footer>

<style>
   .site-footer {
      border-block-start: 3px solid var(--rule);
      background: var(--surface-card);

      .site-footer-inner {
         display: grid;
         grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
         gap: var(--pad-xxl);
         max-inline-size: var(--page-max);
         margin-inline: auto;
         padding: var(--pad-xxl) var(--page-gutter);
      }

      .about {
         display: flex;
         flex-direction: column;
         gap: var(--pad-s);
      }

      .nameplate {
         font-family: var(--font-display);
         font-size: 2rem;
         font-weight: 800;
         line-height: 1;
         letter-spacing: -0.03em;
         color: var(--ink);
         text-decoration: none;

         .nameplate-raw {
            color: var(--red-ink);
         }
      }

      nav {
         display: flex;
         flex-direction: column;
         gap: var(--pad-s);
      }

      .kicker {
         color: var(--ink-muted);
      }

      ul {
         display: flex;
         flex-direction: column;
         gap: var(--pad-xs);
         margin: 0;
         padding: 0;
         list-style: none;
      }

      li {
         margin: 0;
         padding: 0;
         font-family: var(--font-ui);
         font-size: var(--text-s);

         a {
            color: var(--ink);
            text-decoration: none;

            &:hover {
               text-decoration: underline;
            }
         }
      }

      .legal {
         grid-column: 1 / -1;
         padding-block-start: var(--pad-l);
         border-block-start: 1px solid var(--line);
      }
   }

   @media print {
      .site-footer {
         display: none;
      }
   }
</style>
