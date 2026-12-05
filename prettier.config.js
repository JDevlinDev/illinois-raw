/** @type {import("prettier").Config} */
const config = {
   useTabs: false,
   tabWidth: 3,
   singleQuote: true,
   trailingComma: 'none',
   printWidth: 100,
   plugins: ['prettier-plugin-svelte'],
   overrides: [{ files: '*.md', options: { tabWidth: 2 } }]
};

export default config;
