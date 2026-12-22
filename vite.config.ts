import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Public defaults for Paombong so a deploy works without a .env file.
// A value from .env files or the hosting provider still wins.
const defaults: Record<string, string> = {
  VITE_SITE_NAME: 'Better Paombong',
  VITE_SITE_TITLE:
    'Better Paombong: Services and Officials in Paombong, Bulacan',
  VITE_GOVERNMENT_NAME: 'Paombong',
  VITE_GOVERNMENT_TYPE: 'Municipality',
  VITE_PROVINCE: 'Bulacan',
  VITE_REGION: 'Central Luzon',
  VITE_SITE_DESCRIPTION:
    'Community-run portal for Paombong, Bulacan. Find municipal officials, offices, services, and public information.',
  VITE_SITE_KEYWORDS:
    'paombong, bulacan, local government, municipal hall, services',
  VITE_WEBSITE_URL: 'https://betterpaombong.org',
  VITE_OG_IMAGE_URL: 'https://betterpaombong.org/og-image.png',
  // The community chat linked in the footer, /about and /get-involved. Until
  // Paombong has its own server, this is the national BetterGov.ph one.
  VITE_DISCORD_NAME: 'BetterGov.ph Discord',
  VITE_DISCORD_URL: 'https://discord.gg/bettergovph',
  // The project's own Facebook page, linked in the footer, /about and
  // /get-involved, and named in index.html for search engines.
  VITE_FACEBOOK_URL: 'https://www.facebook.com/profile.php?id=61597930799203',
  // A public address for the project. Setting it adds an "Email us" button to
  // the contact form on /about.
  VITE_CONTACT_EMAIL: '',
};

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  for (const [key, value] of Object.entries(defaults)) {
    if (!env[key]) process.env[key] = value;
  }
  return {
    base: process.env.BASE_PATH || '/',
    plugins: [react(), tailwindcss()],
    assetsInclude: ['**/*.md'],
  };
});
