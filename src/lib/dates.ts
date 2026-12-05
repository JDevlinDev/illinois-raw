// Dates are shown as a reader in Illinois would write them, whatever the server's or
// the reader's own time zone.
const long_date = new Intl.DateTimeFormat('en-US', {
   dateStyle: 'long',
   timeZone: 'America/Chicago'
});

// "2026-01-15T09:00:00-06:00" becomes "January 15, 2026".
export function format_date(iso: string): string {
   return long_date.format(new Date(iso));
}
