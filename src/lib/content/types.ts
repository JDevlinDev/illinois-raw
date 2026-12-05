// The shape of a story. Every page and component that shows a story reads this shape,
// so where stories are stored can change without changing a page.

export type Image = {
   // The address of the image file. With no `src`, a labeled placeholder is drawn.
   src?: string;
   alt: string;
   caption?: string;
   credit?: string;
   // Width over height, as CSS writes it: '3 / 2'.
   ratio?: string;
};

// One part of a story's body, in reading order.
export type Block =
   | { type: 'paragraph'; text: string }
   | { type: 'heading'; text: string }
   | { type: 'pull_quote'; text: string; attribution?: string }
   | { type: 'figure'; image: Image };

export type Story = {
   // The last part of the story's address: /stories/<slug>. Never changes once published.
   slug: string;
   // The slug of a section in src/lib/site.ts.
   section: string;
   headline: string;
   dek: string;
   byline: string;
   // ISO 8601, with a time zone offset.
   published: string;
   updated?: string;
   image?: Image;
   body: Block[];
};
