// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';

export default defineConfig({
	site: 'https://jakubszkaradek.github.io',
	integrations: [
		mermaid({ autoTheme: true }),
		starlight({
			title: 'Jakub Szkaradek',
			description:
				'Portfolio studenta cyberbezpieczeństwa AGH: platforma Głośniej, homelab, CTF dla chatbota LLM i laboratorium ataków na Wi-Fi.',
			defaultLocale: 'root',
			locales: { root: { label: 'Polski', lang: 'pl' } },
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/jakubszkaradek' },
			],
			customCss: ['./src/styles/custom.css'],
			sidebar: [
				{ label: 'O mnie', slug: 'o-mnie' },
				{ label: 'Projekty', items: [{ autogenerate: { directory: 'projekty' } }] },
				{ label: 'Kontakt', slug: 'kontakt' },
			],
		}),
	],
});
