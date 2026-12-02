/**
 * The site's public settings (DEC-390). Everything here is public: no secret ever belongs in this folder's code.
 * The address and the booking link are read at build time, so each host sets them without a code change.
 */
export const SITE_NAME = "Ignova";
/** The site's own address, for canonical links, the sitemap and previews. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ignova.co.uk").replace(/\/$/, "");
/**
 * The Founder's Microsoft Bookings page (DEC-388: a link, never an embed). Not set until the Founder creates it; until
 * then the Book page says how to write to us instead.
 */
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL ?? "";
/** The public addresses (DEC-390 item 5). */
export const HELLO_EMAIL = "hello@ignova.co.uk";
export const PRIVACY_EMAIL = "privacy@ignova.co.uk";
/** Whether search engines may index the site: off until launch. */
export const INDEXABLE = process.env.NEXT_PUBLIC_INDEXABLE === "true";
