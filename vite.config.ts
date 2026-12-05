import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, type Plugin } from 'vite';

// In development, Vite updates the browser when a file the browser has loaded changes, but
// a change to server-only code, such as a load function or a database query, only reloads
// the server. This reloads every open page as well, so it shows what the new code returns.
function reload_browsers(): Plugin {
   return {
      name: 'reload_browsers',
      apply: 'serve',
      hotUpdate({ type, file, modules, server }) {
         if (this.environment.name !== 'ssr' || type !== 'update' || !modules.length) return;
         const client = server.environments.client;
         if (client.moduleGraph.getModulesByFile(file)?.size) return;
         client.hot.send({ type: 'full-reload' });
      }
   };
}

export default defineConfig({
   plugins: [
      sveltekit({
         compilerOptions: {
            // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
            runes: ({ filename }) =>
               filename.split(/[/\\]/).includes('node_modules') ? undefined : true
         },

         // adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
         // If your environment is not supported, or you settled on a specific environment, switch out the adapter.
         // See https://svelte.dev/docs/kit/adapters for more information about adapters.
         adapter: adapter()
      }),
      reload_browsers()
   ]
});
