// The facts about the site that more than one page shows: its name, its address, and
// its sections. The navigation, the footer, and each page's <title> read from here.

export type Section = {
   slug: string;
   name: string;
   // One sentence, shown at the top of the section's page and in its meta description.
   description: string;
};

export const site = {
   name: 'Illinois RAW',
   expansion: 'Illinois Resource Analytics Watchdog',
   domain: 'illinoisraw.com',
   url: 'https://illinoisraw.com',
   // Placeholder: the line under the nameplate and the default meta description.
   description: 'Placeholder description of what Illinois RAW covers, in one sentence.'
} as const;

// Placeholder sections: the names, order, and descriptions are the publisher's call.
export const sections: Section[] = [
   {
      slug: 'housing',
      name: 'Housing',
      description: 'Placeholder description of the Housing section.'
   },
   {
      slug: 'courts',
      name: 'Courts',
      description: 'Placeholder description of the Courts section.'
   },
   {
      slug: 'analysis',
      name: 'Analysis',
      description: 'Placeholder description of the Analysis section.'
   }
];

// Pages that are not sections, in the order the navigation and footer list them.
export const pages = [
   { href: '/research', name: 'Research' },
   { href: '/about', name: 'About' }
] as const;

export function read_section(slug: string): Section | undefined {
   return sections.find((section) => section.slug === slug);
}
