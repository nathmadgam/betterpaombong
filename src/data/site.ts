/**
 * Links and contact details used across the site.
 *
 * To change one, set the matching VITE_ value in vite.config.ts or at the
 * hosting provider. Markdown pages read the same values as {DISCORD_URL},
 * {DISCORD_NAME} and {FACEBOOK_URL}.
 */
const env = import.meta.env;

export const REPO_URL = 'https://github.com/nathmadgam/betterpaombong';
export const ISSUES_URL = `${REPO_URL}/issues`;

export const OFFICIAL_SITE_URL = 'https://paombong.gov.ph/';

export const DISCORD_NAME: string = env.VITE_DISCORD_NAME;
export const DISCORD_URL: string = env.VITE_DISCORD_URL;

export const FACEBOOK_URL: string = env.VITE_FACEBOOK_URL;

/** Empty until the project has a public address; the contact form adapts. */
export const CONTACT_EMAIL: string = env.VITE_CONTACT_EMAIL || '';
